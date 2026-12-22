import { randomUUID } from "node:crypto";
import Session from "../models/Session.js";
import { streamClient, chatClient, upsertStreamUser } from "../lib/stream.js";
import { clearTries, hashPassword, isValidPassword, takeTry, verifyPassword } from "../lib/sessionPassword.js";

// callId is enough to connect to the video call, so only members may see it
function hideCallId(session, userId) {
  const visible = session.toObject();
  const isMember = [session.host, session.participant].some((member) => member?._id.equals(userId));
  if (!isMember) delete visible.callId;
  return visible;
}

export async function createSession(req, res) {
  try {
    const { problem, difficulty, password } = req.body ?? {};
    const userId = req.user._id;
    const clerkId = req.user.clerkId;
    if (!problem || !difficulty) {
      return res.status(400).json({ message: "Problem and difficulty are required" });
    }
    if (!isValidPassword(password)) {
      return res.status(400).json({ message: "Password must be 6 to 128 characters" });
    }

    await upsertStreamUser({
      id: clerkId,
      name: req.user.name,
      image: req.user.profileImage,
    });

    const callId = `session_${randomUUID()}`;
    const passwordHash = await hashPassword(password);
    const session = await Session.create({ problem, difficulty, host: userId, callId, passwordHash });
    await streamClient.video.call("default", callId).getOrCreate({
      data: {
        created_by_id: clerkId,
        custom: { problem, difficulty, sessionId: session._id.toString() }
      }
    });

    const channel = chatClient.channel("messaging", callId, {
      name: `${problem} session`,
      created_by_id: clerkId,
      members: [clerkId],
    });
    await channel.create();

    const created = session.toObject();
    delete created.passwordHash;
    res.status(201).json({ message: "Session created successfully", session: created });
  } catch (error) {
    console.error("Error creating session:", error);
    res.status(500).json({ message: error.message || "Error creating session" });
  }
}

export async function getActiveSession(req, res) {
  try {
    const sessions = await Session.find({ status: "active" })
      .populate("host", "name profileImage email clerkId")
      .populate("participant", "clerkId")
      .sort({ createdAt: -1 })
      .limit(20);
    res.status(200).json({ sessions: sessions.map((s) => hideCallId(s, req.user._id)) });

  } catch (error) {
    console.log("Error in the ActiveSessions controller", error.message);
    res.status(500).json({ message: "Internal server error" })

  }
}

export async function getMyRecentSessions(req, res) {
  try {
    const userId = req.user._id;

    // get sessions where user is either host or participant
    const sessions = await Session.find({
      status: "completed",
      $or: [{ host: userId }, { participant: userId }],
    })
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({ sessions });
  } catch (error) {
    console.log("Error in getMyRecentSessions controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getSessionById(req, res) {
  try {
    const { id } = req.params;

    const session = await Session.findById(id)
      .populate("host", "name email profileImage clerkId")
      .populate("participant", "name email profileImage clerkId");

    if (!session) return res.status(404).json({ message: "Session not found" });

    res.status(200).json({ session: hideCallId(session, req.user._id) });
  } catch (error) {
    console.log("Error in getSessionById controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function joinSession(req, res) {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const clerkId = req.user.clerkId;

    const session = await Session.findById(id).select("+passwordHash");

    if (!session) return res.status(404).json({ message: "Session not found" });

    if (session.status !== "active") {
      return res.status(400).json({ message: "Cannot join a completed session" });
    }

    if (session.host.toString() === userId.toString()) {
      return res.status(400).json({ message: "Host cannot join their own session as participant" });
    }

    // check if session is already full - has a participant
    if (session.participant) return res.status(409).json({ message: "Session is full" });

    const tryKey = `${session._id}:${userId}`;
    if (!takeTry(tryKey)) {
      return res.status(429).json({ message: "Too many wrong passwords. Try again in a minute." });
    }
    if (!(await verifyPassword(req.body?.password, session.passwordHash))) {
      return res.status(403).json({ message: "Incorrect password" });
    }
    clearTries(tryKey);

    // claim the seat atomically so two simultaneous joins can't both succeed
    const joined = await Session.findOneAndUpdate(
      { _id: id, status: "active", participant: null },
      { participant: userId },
      { new: true }
    );
    if (!joined) return res.status(409).json({ message: "Session is full" });

    await upsertStreamUser({
      id: clerkId,
      name: req.user.name,
      image: req.user.profileImage,
    });

    const channel = chatClient.channel("messaging", session.callId);
    await channel.addMembers([clerkId]);

    res.status(200).json({ session: joined });
  } catch (error) {
    console.log("Error in joinSession controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function endSession(req, res) {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const session = await Session.findById(id);

    if (!session) return res.status(404).json({ message: "Session not found" });

    // check if user is the host
    if (session.host.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Only the host can end the session" });
    }

    // check if session is already completed
    if (session.status === "completed") {
      return res.status(400).json({ message: "Session is already completed" });
    }

    // mark completed first (atomically) so a Stream failure can't leave the session stuck open
    const ended = await Session.findOneAndUpdate(
      { _id: id, status: "active" },
      { status: "completed" },
      { new: true }
    );
    if (!ended) return res.status(400).json({ message: "Session is already completed" });

    // clean up Stream resources; failures here are logged, not fatal
    try {
      await streamClient.video.call("default", session.callId).delete({ hard: true });
    } catch (error) {
      console.error("Failed to delete Stream call:", error.message);
    }
    try {
      await chatClient.channel("messaging", session.callId).delete();
    } catch (error) {
      console.error("Failed to delete Stream chat channel:", error.message);
    }

    res.status(200).json({ session: ended, message: "Session ended successfully" });
  } catch (error) {
    console.log("Error in endSession controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}