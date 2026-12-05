import {
  CallControls,
  CallingState,
  SpeakerLayout,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";
import { Loader2Icon, MessageSquareIcon, UsersIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Channel, Chat, MessageComposer, MessageList, Thread, Window } from "stream-chat-react";
import useTheme from "../hooks/useTheme";

import "@stream-io/video-react-sdk/dist/css/styles.css";
import "stream-chat-react/dist/css/index.css";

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
          <Loader2Icon className="size-10 mx-auto animate-spin text-primary mb-4" />
          <p className="text-base-content/70">Joining call...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex gap-3 relative str-video">
      <div className="flex-1 flex flex-col gap-3 min-w-0">
        {/* Participants count and chat toggle */}
        <div className="flex items-center justify-between gap-2 bg-base-100 border border-base-300 px-4 py-2.5 rounded-box">
          <div className="flex items-center gap-2 text-sm text-base-content">
            <UsersIcon className="size-4 text-primary" />
            <span className="font-medium">
              {participantCount} {participantCount === 1 ? "participant" : "participants"}
            </span>
          </div>
          {chatClient && channel && (
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className={`btn btn-sm gap-2 ${isChatOpen ? "btn-primary btn-soft" : "btn-ghost"}`}
              title={isChatOpen ? "Hide chat" : "Show chat"}
            >
              <MessageSquareIcon className="size-4" />
              Chat
            </button>
          )}
        </div>

        <div className="flex-1 rounded-box overflow-hidden relative bg-neutral">
          <SpeakerLayout />
        </div>

        <div className="bg-base-100 border border-base-300 p-2 rounded-box flex justify-center">
          <CallControls onLeave={() => navigate("/dashboard")} />
        </div>
      </div>

      {/* CHAT */}
      {chatClient && channel && (
        <div
          className={`flex flex-col rounded-box overflow-hidden bg-base-100 transition-all duration-300 ease-in-out ${
            isChatOpen ? "w-80 opacity-100 border border-base-300" : "w-0 opacity-0"
          }`}
        >
          {isChatOpen && (
            <>
              <div className="px-4 py-3 border-b border-base-300 flex items-center justify-between">
                <h3 className="font-semibold text-base-content">Session chat</h3>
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
  );
}

export default VideoCallUI;
