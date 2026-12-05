import { CheckCircle2Icon, MicIcon, PlayIcon, VideoIcon } from "lucide-react";

// A static, code-built preview of a live session: problem, editor, and video.
// Purely decorative, so it is hidden from screen readers.

const CODE = [
  [
    ["k", "function "],
    ["f", "twoSum"],
    ["p", "(nums, target) {"],
  ],
  [
    ["p", "  "],
    ["k", "const "],
    ["v", "seen"],
    ["p", " = "],
    ["k", "new "],
    ["f", "Map"],
    ["p", "();"],
  ],
  [
    ["p", "  "],
    ["k", "for "],
    ["p", "("],
    ["k", "let "],
    ["v", "i"],
    ["p", " = "],
    ["n", "0"],
    ["p", "; i < nums.length; i++) {"],
  ],
  [
    ["p", "    "],
    ["k", "const "],
    ["v", "need"],
    ["p", " = target - nums[i];"],
  ],
  [
    ["p", "    "],
    ["k", "if "],
    ["p", "(seen."],
    ["f", "has"],
    ["p", "(need)) "],
    ["k", "return "],
    ["p", "[seen."],
    ["f", "get"],
    ["p", "(need), i];"],
  ],
  [
    ["p", "    seen."],
    ["f", "set"],
    ["p", "(nums[i], i);"],
  ],
  [["p", "  }"]],
  [["p", "}"]],
  [],
  [["c", "// Test cases"]],
  [
    ["v", "console"],
    ["p", "."],
    ["f", "log"],
    ["p", "(twoSum(["],
    ["n", "2, 7, 11, 15"],
    ["p", "], "],
    ["n", "9"],
    ["p", "));"],
  ],
];

const TOKEN_CLASS = {
  k: "text-violet-400",
  f: "text-sky-400",
  v: "text-zinc-100",
  n: "text-amber-300",
  c: "text-zinc-500 italic",
  p: "text-zinc-300",
};

function VideoTile({ label, initials, tone, speaking }) {
  return (
    <div
      className={`relative aspect-video rounded-lg overflow-hidden bg-linear-to-br ${tone} ${
        speaking ? "ring-2 ring-primary" : "ring-1 ring-white/10"
      }`}
    >
      <div className="absolute inset-0 grid place-items-center">
        <div className="size-10 rounded-full bg-black/30 backdrop-blur text-white text-sm font-semibold grid place-items-center">
          {initials}
        </div>
      </div>
      <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] text-white">
        <MicIcon className="size-2.5" />
        {label}
      </div>
    </div>
  );
}

function AppMockup() {
  return (
    <div className="relative" aria-hidden="true">
      {/* glow behind the window */}
      <div className="absolute -inset-x-6 -top-6 bottom-6 rounded-[2rem] bg-linear-to-r from-primary/40 via-secondary/30 to-primary/40 blur-3xl opacity-40" />

      <div className="relative rounded-2xl glass-panel shadow-2xl shadow-black/20 overflow-hidden text-left select-none">
        {/* window bar */}
        <div className="flex items-center gap-3 px-4 h-10 border-b border-base-content/10">
          <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto hidden sm:flex items-center gap-2 rounded-md bg-base-content/5 px-3 py-1 text-xs text-base-content/50 font-mono">
            codearena / session / two-sum
          </div>
          <span className="ml-auto sm:ml-0 badge badge-sm badge-soft badge-success gap-1.5">
            <span className="size-1.5 rounded-full bg-success animate-pulse" />
            Live
          </span>
        </div>

        <div className="grid grid-cols-12 min-h-[340px]">
          {/* problem */}
          <div className="hidden md:block col-span-3 border-r border-base-content/10 p-4 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Two Sum</span>
              <span className="badge badge-xs badge-soft badge-success">Easy</span>
            </div>
            <p className="text-xs leading-relaxed text-base-content/60">
              Return the indices of the two numbers that add up to the target.
            </p>
            <div className="rounded-md bg-base-content/5 p-2.5 font-mono text-[11px] space-y-1">
              <div>
                <span className="text-primary">Input:</span> [2,7,11,15], 9
              </div>
              <div>
                <span className="text-secondary">Output:</span> [0,1]
              </div>
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-full rounded bg-base-content/10" />
              <div className="h-1.5 w-4/5 rounded bg-base-content/10" />
              <div className="h-1.5 w-3/5 rounded bg-base-content/10" />
            </div>
          </div>

          {/* editor */}
          <div className="col-span-12 sm:col-span-8 md:col-span-6 flex flex-col bg-zinc-950">
            <div className="flex items-center justify-between px-3 h-9 border-b border-white/10">
              <span className="rounded-t-md border-b-2 border-primary px-2 py-1 text-xs font-mono text-zinc-200">
                solution.js
              </span>
              <span className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[11px] font-semibold text-primary-content">
                <PlayIcon className="size-3" />
                Run
              </span>
            </div>
            <pre className="flex-1 p-3 font-mono text-[12px] leading-6 overflow-hidden">
              {CODE.map((line, idx) => (
                <div key={idx} className="flex">
                  <span className="w-6 shrink-0 text-right pr-3 text-zinc-600">{idx + 1}</span>
                  <span className="whitespace-pre">
                    {line.map(([type, text], j) => (
                      <span key={j} className={TOKEN_CLASS[type]}>
                        {text}
                      </span>
                    ))}
                    {idx === CODE.length - 1 && (
                      <span className="inline-block w-[7px] h-4 align-middle bg-primary ml-0.5 animate-blink" />
                    )}
                  </span>
                </div>
              ))}
            </pre>
            <div className="flex items-center gap-2 px-3 h-9 border-t border-white/10 text-[11px] font-mono text-emerald-400">
              <CheckCircle2Icon className="size-3.5" />
              All tests passed · [0, 1]
            </div>
          </div>

          {/* video + chat */}
          <div className="hidden sm:flex col-span-4 md:col-span-3 flex-col gap-2.5 p-3 border-l border-base-content/10">
            <VideoTile label="You" initials="YO" tone="from-emerald-600 to-teal-800" speaking />
            <VideoTile label="Partner" initials="PA" tone="from-sky-600 to-indigo-800" />
            <div className="mt-auto space-y-1.5">
              <div className="w-fit max-w-[90%] rounded-lg rounded-bl-sm bg-base-content/10 px-2.5 py-1.5 text-[11px]">
                Try a hash map?
              </div>
              <div className="ml-auto w-fit max-w-[90%] rounded-lg rounded-br-sm bg-primary/20 text-[11px] px-2.5 py-1.5">
                On it, O(n) 🚀
              </div>
            </div>
            <div className="flex justify-center gap-2 pt-1">
              <span className="size-7 rounded-full bg-base-content/10 grid place-items-center">
                <MicIcon className="size-3.5" />
              </span>
              <span className="size-7 rounded-full bg-base-content/10 grid place-items-center">
                <VideoIcon className="size-3.5" />
              </span>
              <span className="size-7 rounded-full bg-error text-error-content grid place-items-center text-[10px] font-bold">
                ✕
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppMockup;
