import { Loader2Icon, TerminalIcon, XIcon } from "lucide-react";

// `isRunning` and `onClose` are optional: the session page uses them for its
// slide-up console; the problem page shows the panel permanently.
function OutputPanel({ output, isRunning = false, onClose }) {
  return (
    <div className="h-full bg-base-100 flex flex-col">
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-base-300">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <TerminalIcon className="size-4 text-base-content/60" />
          Output
        </span>
        <div className="flex items-center gap-2">
          {isRunning ? (
            <span className="badge badge-sm badge-soft badge-info gap-1.5">
              <Loader2Icon className="size-3 animate-spin" />
              Running
            </span>
          ) : (
            output && (
              <span
                className={`badge badge-sm badge-soft ${output.success ? "badge-success" : "badge-error"}`}
              >
                {output.success ? "Success" : "Error"}
              </span>
            )
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="btn btn-ghost btn-xs btn-square"
              aria-label="Close output"
              title="Close (Esc)"
            >
              <XIcon className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 font-mono text-sm">
        {isRunning ? (
          <p className="font-sans text-base-content/50">Running your code...</p>
        ) : output === null ? (
          <p className="font-sans text-base-content/50">Run your code to see the output here.</p>
        ) : output.success ? (
          <pre className="whitespace-pre-wrap text-base-content">{output.output}</pre>
        ) : (
          <>
            {output.output && (
              <pre className="whitespace-pre-wrap text-base-content mb-2">{output.output}</pre>
            )}
            <pre className="whitespace-pre-wrap text-error">{output.error}</pre>
          </>
        )}
      </div>
    </div>
  );
}

export default OutputPanel;
