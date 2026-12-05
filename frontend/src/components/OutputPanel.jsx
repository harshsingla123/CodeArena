import { TerminalIcon } from "lucide-react";

function OutputPanel({ output }) {
  return (
    <div className="h-full bg-base-100 flex flex-col">
      <div className="flex items-center justify-between px-4 py-2 border-b border-base-300">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <TerminalIcon className="size-4 text-base-content/60" />
          Output
        </span>
        {output && (
          <span
            className={`badge badge-sm badge-soft ${output.success ? "badge-success" : "badge-error"}`}
          >
            {output.success ? "Success" : "Error"}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4 font-mono text-sm">
        {output === null ? (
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
