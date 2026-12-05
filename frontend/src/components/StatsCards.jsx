import { TrophyIcon, UsersIcon } from "lucide-react";

function StatsCards({ activeSessionsCount, recentSessionsCount }) {
  const stats = [
    {
      label: "Active sessions",
      value: activeSessionsCount,
      icon: UsersIcon,
      tone: "bg-primary/10 text-primary",
      live: true,
    },
    {
      label: "Completed sessions",
      value: recentSessionsCount,
      icon: TrophyIcon,
      tone: "bg-warning/10 text-warning",
    },
  ];

  return (
    <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 content-start">
      {stats.map(({ label, value, icon, tone, live }) => {
        const Icon = icon;
        return (
          <div key={label} className="card bg-base-100 border border-base-300">
            <div className="card-body flex-row items-center gap-4">
              <div className={`size-12 rounded-xl grid place-items-center ${tone}`}>
                <Icon className="size-6" />
              </div>
              <div>
                <div className="text-3xl font-bold font-mono">{value}</div>
                <div className="text-sm text-base-content/60">{label}</div>
              </div>
              {live && (
                <span className="badge badge-soft badge-success gap-1.5 ml-auto self-start">
                  <span className="size-1.5 rounded-full bg-success animate-pulse" />
                  Live
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
