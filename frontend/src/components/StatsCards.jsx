import { BookOpenIcon, RadioIcon, TrophyIcon } from "lucide-react";
import { PROBLEMS } from "../data/problems";
import Reveal from "./Reveal";

function StatsCards({ activeSessionsCount, recentSessionsCount, isLoading }) {
  const stats = [
    {
      label: "Live now",
      hint: "Active sessions you can join",
      value: activeSessionsCount,
      icon: RadioIcon,
      tone: "from-primary/25 to-primary/5 text-primary",
      glow: "bg-primary/20",
      live: true,
    },
    {
      label: "Completed",
      hint: "Your finished sessions",
      value: recentSessionsCount,
      icon: TrophyIcon,
      tone: "from-warning/25 to-warning/5 text-warning",
      glow: "bg-warning/20",
    },
    {
      label: "Problems",
      hint: "Ready to practice",
      value: Object.keys(PROBLEMS).length,
      icon: BookOpenIcon,
      tone: "from-secondary/25 to-secondary/5 text-secondary",
      glow: "bg-secondary/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
      {stats.map(({ label, hint, value, icon, tone, glow, live }, idx) => {
        const Icon = icon;
        return (
          <Reveal
            key={label}
            delay={idx * 80}
            className="group relative overflow-hidden rounded-2xl border border-base-content/10 bg-base-100 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div
              className={`absolute -top-10 -right-10 size-32 rounded-full ${glow} blur-2xl opacity-60 transition-opacity group-hover:opacity-100`}
              aria-hidden="true"
            />
            <div className="relative flex items-start justify-between">
              <div
                className={`size-11 rounded-xl bg-linear-to-br ${tone} ring-1 ring-base-content/10 grid place-items-center`}
              >
                <Icon className="size-5" />
              </div>
              {live && (
                <span className="badge badge-sm badge-soft badge-success gap-1.5">
                  <span className="size-1.5 rounded-full bg-success animate-pulse" />
                  Live
                </span>
              )}
            </div>
            <div className="relative mt-5">
              {isLoading ? (
                <div className="skeleton h-9 w-14 mb-1" />
              ) : (
                <div className="text-4xl font-bold font-mono tracking-tight">{value ?? "–"}</div>
              )}
              <div className="mt-1 font-medium">{label}</div>
              <div className="text-sm text-base-content/50">{hint}</div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export default StatsCards;
