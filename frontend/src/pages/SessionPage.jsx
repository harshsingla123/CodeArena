import { useUser } from "@clerk/clerk-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useEndSession, useSessionById } from "../hooks/useSessions";
import { PROBLEMS } from "../data/problems";
import { executeCode } from "../lib/piston";
import Navbar from "../components/Navbar";
import JoinSessionForm from "../components/JoinSessionForm";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { formatDifficulty, getDifficultyBadgeClass } from "../lib/utils";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  CrownIcon,
  Loader2Icon,
  LogOutIcon,
  Maximize2Icon,
  Minimize2Icon,
  PhoneOffIcon,
  PlayIcon,
  TerminalIcon,
  TimerIcon,
  UsersIcon,
  VideoIcon,
  XIcon,
} from "lucide-react";
import CodeEditorPanel from "../components/CodeEditorPanel";
import OutputPanel from "../components/OutputPanel";
import { ProblemContent } from "../components/ProblemDescription";

import useStreamClient from "../hooks/useStreamClient";
import { StreamCall, StreamVideo } from "@stream-io/video-react-sdk";
import VideoCallUI from "../components/VideoCallUI";

const H_HANDLE =
  "w-px bg-base-300 hover:bg-primary transition-colors data-[resize-handle-state=drag]:bg-primary";
const V_HANDLE =
  "h-px bg-base-300 hover:bg-primary transition-colors data-[resize-handle-state=drag]:bg-primary";

// Camera panel sizes in the test (LeetCode) layout, as % of the left column's height.
const CAMERA_COLLAPSED = 7; // just the "Video call" header bar (the starting state)
const CAMERA_DEFAULT = 40;
const CAMERA_MAX = 80;

function formatElapsed(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`;
}

function TestTimer({ startedAt }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsed = Math.max(0, Math.floor((now - startedAt) / 1000));
  return (
    <span className="flex items-center gap-2 font-mono text-lg font-semibold tabular-nums">
      <TimerIcon className="size-4 text-primary" />
      {formatElapsed(elapsed)}
    </span>
  );
}

function IconButton({ onClick, label, children, active = false }) {
  return (
    <button
      onClick={onClick}
      className={`btn btn-xs btn-square ${active ? "btn-active" : "btn-ghost"}`}
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  );
}

function SessionPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useUser();
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // Layout state. Before the test: problem + video only.
  // During the test (Start test): LeetCode layout with the editor, in browser fullscreen.
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [cameraMode, setCameraMode] = useState("normal"); // focus layout: "min" | "normal" | "max"
  const [isVideoClosed, setIsVideoClosed] = useState(false); // focus layout only
  const cameraPanelRef = useRef(null);
  const [isTestMode, setIsTestMode] = useState(false);
  const [testStartedAt, setTestStartedAt] = useState(null);

  const { data: sessionData, isLoading: loadingSession, isError, refetch } = useSessionById(id);

  const endSessionMutation = useEndSession();

  const session = sessionData?.session;
  const isHost = session?.host?.clerkId === user?.id;
  const isParticipant = session?.participant?.clerkId === user?.id;

  const { call, channel, chatClient, isInitializingCall, streamClient } = useStreamClient(
    session,
    loadingSession,
    isHost,
    isParticipant,
  );

  // find the problem data based on session problem title
  const problemData = session?.problem
    ? Object.values(PROBLEMS).find((p) => p.title === session.problem)
    : null;

  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState(problemData?.starterCode?.[selectedLanguage] || "");

  // redirect the "participant" when session ends
  useEffect(() => {
    if (!session || loadingSession) return;

    if (session.status === "completed") navigate("/dashboard");
  }, [session, loadingSession, navigate]);

  // update code when problem loads or changes
  useEffect(() => {
    if (problemData?.starterCode?.[selectedLanguage]) {
      setCode(problemData.starterCode[selectedLanguage]);
    }
  }, [problemData, selectedLanguage]);

  // Leaving browser fullscreen (Esc, F11, or the browser's own UI) ends test mode.
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsTestMode(false);
        setIsConsoleOpen(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, []);

  // Esc closes the output console.
  useEffect(() => {
    if (!isConsoleOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsConsoleOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isConsoleOpen]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setSelectedLanguage(newLang);
    // use problem-specific starter code
    const starterCode = problemData?.starterCode?.[newLang] || "";
    setCode(starterCode);
    setOutput(null);
  };

  const handleRunCode = async () => {
    setIsConsoleOpen(true);
    setIsRunning(true);
    setOutput(null);

    const result = await executeCode(selectedLanguage, code);
    setOutput(result);
    setIsRunning(false);
  };

  const handleEndSession = () => {
    if (confirm("Are you sure you want to end this session? All participants will be notified.")) {
      // this will navigate the HOST to dashboard
      endSessionMutation.mutate(id, { onSuccess: () => navigate("/dashboard") });
    }
  };

  const startTest = async () => {
    setCameraMode("min"); // camera starts as just its header; expand or maximize it yourself
    setIsVideoClosed(false);
    setTestStartedAt(Date.now());
    setIsTestMode(true);
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    } catch {
      // Fullscreen can be blocked (e.g. inside an iframe); the focused layout still applies.
    }
  };

  const exitTest = async () => {
    setIsTestMode(false);
    setIsConsoleOpen(false);
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
    } catch {
      // ignore
    }
  };

  const minimizeCamera = () => cameraPanelRef.current?.collapse();
  const maximizeCamera = () => cameraPanelRef.current?.resize(CAMERA_MAX);
  const restoreCamera = () => cameraPanelRef.current?.resize(CAMERA_DEFAULT);

  const handleCameraResize = (size) => {
    if (size <= CAMERA_COLLAPSED + 0.5) setCameraMode("min");
    else if (size >= CAMERA_MAX - 5) setCameraMode("max");
    else setCameraMode("normal");
  };

  // Gate on the data itself, so a failed background refetch never kicks out someone inside.
  if (!session || (!isHost && !isParticipant)) {
    let content = <Loader2Icon className="size-8 animate-spin text-primary" aria-label="Loading" />;
    if (session?.status === "active") {
      content = <JoinSessionForm session={session} onJoined={refetch} />;
    } else if (!session && isError) {
      content = (
        <div className="text-center" role="alert">
          <p className="font-semibold">Could not load this session</p>
          <p className="text-sm text-base-content/60 mt-1 mb-4">
            It may not exist, or the server can't be reached.
          </p>
          <Link to="/dashboard" className="btn btn-primary btn-sm">
            Back to dashboard
          </Link>
        </div>
      );
    }
    return (
      <div className="h-screen bg-base-200 flex flex-col">
        <Navbar />
        <main className="flex-1 grid place-items-center p-4">{content}</main>
      </div>
    );
  }

  const isFocus = isTestMode;
  // Size the camera panel mounts with (it remounts when the video is closed and reopened).
  const cameraStartSize = cameraMode === "min" ? CAMERA_COLLAPSED : CAMERA_DEFAULT;

  // ---------- building blocks (placed differently by each layout) ----------

  const videoBody = isInitializingCall ? (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <Loader2Icon className="size-8 mx-auto animate-spin text-primary mb-3" />
        <p className="text-sm text-base-content/70">Connecting to video call...</p>
      </div>
    </div>
  ) : !streamClient || !call ? (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <div className="size-12 mx-auto mb-3 rounded-full bg-error/10 text-error grid place-items-center">
          <PhoneOffIcon className="size-6" />
        </div>
        <p className="font-semibold">Connection failed</p>
        <p className="text-sm text-base-content/60">Unable to connect to the video call.</p>
      </div>
    </div>
  ) : (
    <StreamVideo client={streamClient}>
      <StreamCall call={call}>
        <VideoCallUI chatClient={chatClient} channel={channel} />
      </StreamCall>
    </StreamVideo>
  );

  const problemPane = (
    <div className="h-full overflow-y-auto bg-base-200">
      <div className="p-5 bg-base-100 border-b border-base-300">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold tracking-tight">
                {session?.problem || "Loading..."}
              </h1>
              {session?.difficulty && (
                <span className={`badge ${getDifficultyBadgeClass(session.difficulty)}`}>
                  {formatDifficulty(session.difficulty)}
                </span>
              )}
            </div>
            {problemData?.category && (
              <p className="text-sm text-base-content/60">{problemData.category}</p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-base-content/70">
              <span className="flex items-center gap-1.5">
                <CrownIcon className="size-4 text-warning" />
                {session?.host?.name || "Loading..."}
              </span>
              <span className="flex items-center gap-1.5">
                <UsersIcon className="size-4" />
                {session?.participant ? 2 : 1}/2 participants
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-end items-center gap-2 shrink-0">
            {session?.status === "active" && !isTestMode && (
              <button onClick={startTest} className="btn btn-primary btn-sm gap-2">
                <PlayIcon className="size-4" />
                Start test
              </button>
            )}
            {isHost && session?.status === "active" && (
              <button
                onClick={handleEndSession}
                disabled={endSessionMutation.isPending}
                className="btn btn-error btn-soft btn-sm gap-2"
              >
                {endSessionMutation.isPending ? (
                  <Loader2Icon className="size-4 animate-spin" />
                ) : (
                  <LogOutIcon className="size-4" />
                )}
                End session
              </button>
            )}
            {session?.status === "completed" && (
              <span className="badge badge-ghost">Completed</span>
            )}
          </div>
        </div>
      </div>

      <ProblemContent problem={problemData} />
    </div>
  );

  const editorActions = (
    <>
      <button
        onClick={() => setIsConsoleOpen((open) => !open)}
        className={`btn btn-sm gap-2 ${isConsoleOpen ? "btn-active" : "btn-ghost"}`}
        aria-pressed={isConsoleOpen}
        title={isConsoleOpen ? "Hide output" : "Show output"}
      >
        <TerminalIcon className="size-4" />
        <span className="hidden lg:inline">Console</span>
      </button>
      {isFocus && isVideoClosed && (
        <button
          onClick={() => {
            setCameraMode("normal");
            setIsVideoClosed(false);
          }}
          className="btn btn-sm btn-ghost gap-2"
          title="Show video call"
        >
          <VideoIcon className="size-4" />
          <span className="hidden lg:inline">Video</span>
        </button>
      )}
    </>
  );

  const editorPane = (
    <div className="relative h-full overflow-hidden">
      <CodeEditorPanel
        selectedLanguage={selectedLanguage}
        code={code}
        isRunning={isRunning}
        onLanguageChange={handleLanguageChange}
        onCodeChange={(value) => setCode(value)}
        onRunCode={handleRunCode}
        extraActions={editorActions}
      />

      {/* Slide-up console: hidden until you run code or open it */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 h-[45%] min-h-40 border-t border-base-300 shadow-[0_-12px_32px_-12px_rgba(0,0,0,0.35)] transition-transform duration-300 ease-out ${
          isConsoleOpen ? "translate-y-0" : "translate-y-full"
        }`}
        inert={!isConsoleOpen}
      >
        <OutputPanel
          output={output}
          isRunning={isRunning}
          onClose={() => setIsConsoleOpen(false)}
        />
      </div>
    </div>
  );

  const cameraPanel = (
    <div className="h-full flex flex-col bg-base-200">
      <div
        className={`shrink-0 flex items-center justify-between gap-2 px-3 border-b border-base-300 bg-base-100 ${
          cameraMode === "min" ? "flex-1 min-h-11" : "h-11"
        }`}
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <VideoIcon className="size-4 text-primary" />
          Video call
          {cameraMode === "min" && call && (
            <span className="badge badge-xs badge-soft badge-success gap-1">
              <span className="size-1 rounded-full bg-success animate-pulse" />
              Live
            </span>
          )}
        </span>

        <div className="flex items-center gap-1">
          {cameraMode === "min" ? (
            <IconButton onClick={restoreCamera} label="Show camera">
              <ChevronUpIcon className="size-4" />
            </IconButton>
          ) : (
            <IconButton onClick={minimizeCamera} label="Minimize">
              <ChevronDownIcon className="size-4" />
            </IconButton>
          )}
          {cameraMode === "max" ? (
            <IconButton onClick={restoreCamera} label="Restore">
              <Minimize2Icon className="size-4" />
            </IconButton>
          ) : (
            <IconButton onClick={maximizeCamera} label="Maximize">
              <Maximize2Icon className="size-4" />
            </IconButton>
          )}
          <IconButton onClick={() => setIsVideoClosed(true)} label="Close video (keeps the call)">
            <XIcon className="size-4" />
          </IconButton>
        </div>
      </div>

      {/* Hidden (not unmounted) when minimized, so you still hear your partner. */}
      <div className={`flex-1 min-h-0 p-3 ${cameraMode === "min" ? "hidden" : ""}`}>
        {videoBody}
      </div>
    </div>
  );

  return (
    <div className="h-screen bg-base-100 flex flex-col">
      {isTestMode ? (
        <header className="h-12 shrink-0 grid grid-cols-3 items-center gap-4 px-4 border-b border-base-300 bg-base-100">
          <div className="flex items-center gap-3 min-w-0">
            <span className="badge badge-sm badge-soft badge-error gap-1.5 shrink-0">
              <span className="size-1.5 rounded-full bg-error animate-pulse" />
              Test in progress
            </span>
            <span className="font-semibold truncate">{session?.problem}</span>
          </div>
          <div className="flex justify-center">
            {testStartedAt && <TestTimer startedAt={testStartedAt} />}
          </div>
          <div className="flex justify-end">
            <button onClick={exitTest} className="btn btn-sm btn-ghost gap-2">
              <Minimize2Icon className="size-4" />
              Exit test
            </button>
          </div>
        </header>
      ) : (
        <Navbar />
      )}

      <div className="flex-1 min-h-0">
        {isFocus ? (
          /* DURING THE TEST: LeetCode layout. Problem (+ video) left, big editor right. */
          <PanelGroup key="focus" direction="horizontal">
            <Panel defaultSize={40} minSize={25}>
              {isVideoClosed ? (
                <>
                  {problemPane}
                  {/* Video closed: keep the call mounted off-screen so audio continues. */}
                  <div className="hidden">{videoBody}</div>
                </>
              ) : (
                <PanelGroup direction="vertical">
                  <Panel defaultSize={100 - cameraStartSize} minSize={15}>
                    {problemPane}
                  </Panel>
                  <PanelResizeHandle className={V_HANDLE} />
                  <Panel
                    ref={cameraPanelRef}
                    defaultSize={cameraStartSize}
                    minSize={25}
                    collapsible
                    collapsedSize={CAMERA_COLLAPSED}
                    onResize={handleCameraResize}
                  >
                    {cameraPanel}
                  </Panel>
                </PanelGroup>
              )}
            </Panel>

            <PanelResizeHandle className={H_HANDLE} />

            <Panel defaultSize={60} minSize={35}>
              {editorPane}
            </Panel>
          </PanelGroup>
        ) : (
          /* BEFORE THE TEST: problem left, video right. No editor until "Start test". */
          <PanelGroup key="interview" direction="horizontal">
            <Panel defaultSize={45} minSize={28}>
              {problemPane}
            </Panel>

            <PanelResizeHandle className={H_HANDLE} />

            <Panel defaultSize={55} minSize={30}>
              <div className="h-full bg-base-200 p-3">{videoBody}</div>
            </Panel>
          </PanelGroup>
        )}
      </div>
    </div>
  );
}

export default SessionPage;
