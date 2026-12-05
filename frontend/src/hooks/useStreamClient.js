import { useState, useEffect, useRef } from "react";
import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";
import { initializeStreamClient, disconnectStreamClient } from "../lib/stream";
import { sessionApi } from "../api/sessions";

async function safely(label, fn) {
  try {
    await fn();
  } catch (error) {
    console.error(`Cleanup error (${label}):`, error);
  }
}

function useStreamClient(session, loadingSession, isHost, isParticipant) {
  const [streamClient, setStreamClient] = useState(null);
  const [call, setCall] = useState(null);
  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [isInitializingCall, setIsInitializingCall] = useState(true);

  // Resolves when the previous run's teardown has finished. The video client is a
  // module-level singleton, so a new run must not start until the old one has let go of it.
  const teardownRef = useRef(Promise.resolve());

  // Depend on these primitives, not the session object: the session query refetches
  // every few seconds and its object changes whenever any field does (e.g. a participant
  // joins), which would otherwise tear down and rejoin the call.
  const callId = session?.callId;
  const status = session?.status;

  useEffect(() => {
    let cancelled = false;
    let videoCall = null;
    let chatClientInstance = null;

    const initCall = async () => {
      if (!callId || loadingSession) return;
      if (!isHost && !isParticipant) return;
      if (status === "completed") return;

      await teardownRef.current;
      if (cancelled) return;

      setIsInitializingCall(true);

      try {
        const { token, userId, userName, userImage } = await sessionApi.getStreamToken();
        if (cancelled) return;

        const user = { id: userId, name: userName, image: userImage };

        const client = await initializeStreamClient(user, token);
        if (cancelled) return;
        setStreamClient(client);

        videoCall = client.call("default", callId);
        await videoCall.join({ create: true });
        if (cancelled) return;
        setCall(videoCall);

        const apiKey = import.meta.env.VITE_STREAM_API_KEY;
        chatClientInstance = StreamChat.getInstance(apiKey);
        await chatClientInstance.connectUser(user, token);
        if (cancelled) return;
        setChatClient(chatClientInstance);

        const chatChannel = chatClientInstance.channel("messaging", callId);
        await chatChannel.watch();
        if (cancelled) return;
        setChannel(chatChannel);
      } catch (error) {
        if (cancelled) return;
        toast.error("Failed to join video call");
        console.error("Error init call", error);
      } finally {
        if (!cancelled) setIsInitializingCall(false);
      }
    };

    const initPromise = initCall();

    return () => {
      cancelled = true;
      teardownRef.current = (async () => {
        // Let an in-flight setup settle so whatever it created gets torn down too.
        await initPromise;
        if (videoCall) await safely("leave call", () => videoCall.leave());
        if (chatClientInstance) await safely("disconnect chat", () => chatClientInstance.disconnectUser());
        await safely("disconnect video", () => disconnectStreamClient());
      })();
    };
  }, [callId, status, loadingSession, isHost, isParticipant]);

  return {
    streamClient,
    call,
    chatClient,
    channel,
    isInitializingCall,
  };
}

export default useStreamClient;
