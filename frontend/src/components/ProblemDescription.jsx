import { getDifficultyBadgeClass } from "../lib/utils";

const SECTION_CLASS = "rounded-box border border-base-300 bg-base-100 p-5";

// The description, examples, and constraints of a problem. Shared by the
// solo problem page and the live session page.
export function ProblemContent({ problem }) {
  if (!problem) return null;

  return (
    <div className="p-5 space-y-5">
      {problem.description && (
        <section className={SECTION_CLASS}>
          <h2 className="font-semibold mb-3">Description</h2>
          <div className="space-y-3 leading-relaxed text-base-content/85">
            <p>{problem.description.text}</p>
            {problem.description.notes?.map((note, idx) => (
              <p key={idx}>{note}</p>
            ))}
          </div>
        </section>
      )}

      {problem.examples?.length > 0 && (
        <section className={SECTION_CLASS}>
          <h2 className="font-semibold mb-4">Examples</h2>
          <div className="space-y-4">
            {problem.examples.map((example, idx) => (
              <div key={idx}>
                <p className="text-sm font-medium text-base-content/70 mb-2">Example {idx + 1}</p>
                <div className="rounded-lg bg-base-200 border border-base-300 p-4 font-mono text-sm space-y-1.5">
                  <div className="flex gap-2">
                    <span className="text-primary font-semibold min-w-17.5">Input:</span>
                    <span className="break-all">{example.input}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-secondary font-semibold min-w-17.5">Output:</span>
                    <span className="break-all">{example.output}</span>
                  </div>
                  {example.explanation && (
                    <p className="pt-2 mt-2 border-t border-base-300 font-sans text-xs text-base-content/60">
                      <span className="font-semibold">Explanation:</span> {example.explanation}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {problem.constraints?.length > 0 && (
        <section className={SECTION_CLASS}>
          <h2 className="font-semibold mb-3">Constraints</h2>
          <ul className="space-y-2">
            {problem.constraints.map((constraint, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="text-primary">•</span>
                <code className="text-sm font-mono text-base-content/85">{constraint}</code>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function ProblemDescription({ problem, currentProblemId, onProblemChange, allProblems }) {
  return (
    <div className="h-full overflow-y-auto bg-base-200">
      {/* HEADER */}
      <div className="p-5 bg-base-100 border-b border-base-300">
        <div className="flex items-start justify-between gap-3 mb-1">
          <h1 className="text-2xl font-bold tracking-tight">{problem.title}</h1>
          <span className={`badge ${getDifficultyBadgeClass(problem.difficulty)}`}>
            {problem.difficulty}
          </span>
        </div>
        <p className="text-sm text-base-content/60">{problem.category}</p>

        <select
          className="select select-sm w-full mt-4"
          value={currentProblemId}
          onChange={(e) => onProblemChange(e.target.value)}
          aria-label="Switch problem"
        >
          {allProblems.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title} · {p.difficulty}
            </option>
          ))}
        </select>
      </div>

      <ProblemContent problem={problem} />
    </div>
  );
}

export default ProblemDescription;
