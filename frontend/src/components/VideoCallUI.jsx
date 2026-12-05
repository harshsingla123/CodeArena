import {
  CallControls,
  CallingState,
  ParticipantView,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { Loader2Icon, MessageSquareIcon, UsersIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Channel, Chat, MessageComposer, MessageList, Thread, Window } from "stream-chat-react";
import useTheme from "../hooks/useTheme";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/index.css";

// Same-sized tiles for everyone (Stream's SpeakerLayout makes one person big and
// the other a thumbnail). Layout rules live in index.css under .video-grid.
function EvenVideoGrid() {
  const { useParticipants } = useCallStateHooks();
  const participants = useParticipants();
  const count = participants.length > 4 ? "many" : String(participants.length);

  return (
    <div className="video-grid h-full p-2">
      <div className="video-grid__tiles" data-count={count}>
        {participants.map((participant) => (
          <ParticipantView key={participant.sessionId} participant={participant} />
        ))}
      </div>
    </div>
  );
}

function VideoCallUI({ chatClient, channel }) {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { useCallCallingState, useParticipantCount } = useCallStateHooks();
  const callingState = useCallCallingState();
  const participantCount = useParticipantCount();
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (callingState === CallingState.JOINING) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Loader2Icon className="size-8 mx-auto animate-spin text-primary mb-3" />
          <p className="text-sm text-base-content/70">Joining call...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col gap-2 relative str-video">
      {/* Participants count and chat toggle */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-sm text-base-content">
          <UsersIcon className="size-4 text-primary" />
          <span className="font-medium">
            {participantCount} {participantCount === 1 ? "participant" : "participants"}
          </span>
        </div>
        {chatClient && channel && (
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`btn btn-xs gap-1.5 ${isChatOpen ? "btn-primary btn-soft" : "btn-ghost"}`}
            title={isChatOpen ? "Hide chat" : "Show chat"}
          >
            <MessageSquareIcon className="size-3.5" />
            Chat
          </button>
        )}
      </div>

      <div className="relative flex-1 min-h-0 rounded-box overflow-hidden bg-neutral">
        <EvenVideoGrid />

        {/* CHAT: slides over the video so the narrow panel isn't squeezed */}
        {chatClient && channel && (
          <div
            className={`absolute inset-y-0 right-0 z-10 w-full sm:w-72 max-w-full flex flex-col bg-base-100 border-l border-base-300 shadow-xl transition-transform duration-300 ease-out ${
              isChatOpen ? "translate-x-0" : "translate-x-full"
            }`}
            aria-hidden={!isChatOpen}
          >
            {isChatOpen && (
              <>
                <div className="px-3 py-2 border-b border-base-300 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-base-content">Session chat</h3>
                  <button
                    onClick={() => setIsChatOpen(false)}
                    className="btn btn-ghost btn-xs btn-square text-base-content/60"
                    aria-label="Close chat"
                    title="Close chat"
                  >
                    <XIcon className="size-4" />
                  </button>
                </div>
                <div className="flex-1 overflow-hidden">
                  <Chat
                    client={chatClient}
                    theme={isDark ? "str-chat__theme-dark" : "str-chat__theme-light"}
                  >
                    <Channel channel={channel}>
                      <Window>
                        <MessageList />
                        <MessageComposer />
                      </Window>
                      <Thread />
                    </Channel>
                  </Chat>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <CallControls onLeave={() => navigate("/dashboard")} />
      </div>
    </div>
  );
}

export default VideoCallUI;
