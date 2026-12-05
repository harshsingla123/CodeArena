import { Link } from "react-router";
import { ChevronRightIcon } from "lucide-react";
import AppShell from "../components/AppShell";
import Reveal from "../components/Reveal";
import { PROBLEMS } from "../data/problems";
import { getDifficultyBadgeClass } from "../lib/utils.js";

function ProblemsPage() {
  const problems = Object.values(PROBLEMS);
  const countBy = (difficulty) => problems.filter((p) => p.difficulty === difficulty).length;

  const summary = [
    { label: "Total", value: problems.length, tone: "text-base-content" },
    { label: "Easy", value: countBy("Easy"), tone: "text-success" },
    { label: "Medium", value: countBy("Medium"), tone: "text-warning" },
    { label: "Hard", value: countBy("Hard"), tone: "text-error" },
  ];

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        {/* HEADER */}
        <Reveal className="relative overflow-hidden rounded-2xl border border-base-content/10 bg-base-100 p-6 sm:p-8 mb-6">
          <div className="absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
          <div
            className="absolute -top-24 -right-16 size-72 rounded-full bg-secondary/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <p className="text-sm font-semibold text-primary mb-1">Problem library</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
              Practice problems
            </h1>
            <p className="text-base-content/60">
              Sharpen your coding skills with these curated problems.
            </p>
          </div>
        </Reveal>

        {/* SUMMARY */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {summary.map((item, idx) => (
            <Reveal
              key={item.label}
              delay={idx * 60}
              className="rounded-2xl border border-base-content/10 bg-base-100 px-5 py-4"
            >
              <div className="text-sm text-base-content/55">{item.label}</div>
              <div className={`text-3xl font-bold font-mono ${item.tone}`}>{item.value}</div>
            </Reveal>
          ))}
        </div>

        {/* PROBLEMS LIST */}
        <Reveal className="rounded-2xl border border-base-content/10 bg-base-100 divide-y divide-base-content/10 overflow-hidden">
          {problems.map((problem, idx) => (
            <Link
              key={problem.id}
              to={`/problem/${problem.id}`}
              className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-primary/5"
            >
              <span className="w-6 shrink-0 text-sm font-mono text-base-content/40">{idx + 1}</span>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h2 className="font-semibold group-hover:text-primary transition-colors">
                    {problem.title}
                  </h2>
                  <span className={`badge badge-sm ${getDifficultyBadgeClass(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                  <span className="text-xs text-base-content/50">{problem.category}</span>
                </div>
                <p className="text-sm text-base-content/60 line-clamp-1">
                  {problem.description.text}
                </p>
              </div>

              <span className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary">
                Solve
                <ChevronRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </AppShell>
  );
}

export default ProblemsPage;
