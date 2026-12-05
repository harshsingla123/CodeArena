import { CalendarIcon, ClockIcon, Code2Icon, HistoryIcon, LoaderIcon, UsersIcon } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { formatDifficulty, getDifficultyBadgeClass } from "../lib/utils";

function RecentSessions({ sessions, isLoading }) {
  return (
    <div className="card bg-base-100 border border-base-300 mt-6">
      <div className="card-body">
        <div className="flex items-center gap-3 mb-4">
          <div className="size-9 rounded-lg bg-secondary/10 text-secondary grid place-items-center">
            <HistoryIcon className="size-5" />
          </div>
          <h2 className="text-xl font-bold">Your past sessions</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoading ? (
            <div className="col-span-full flex items-center justify-center py-20">
              <LoaderIcon className="size-8 animate-spin text-primary" />
            </div>
          ) : sessions.length > 0 ? (
            sessions.map((session) => (
              <div
                key={session._id}
                className="rounded-box border border-base-300 p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="size-10 shrink-0 rounded-lg bg-base-200 text-base-content/70 grid place-items-center">
                    <Code2Icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold truncate mb-1">{session.problem}</h3>
                    <span className={`badge badge-sm ${getDifficultyBadgeClass(session.difficulty)}`}>
                      {formatDifficulty(session.difficulty)}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-sm text-base-content/60">
                  <div className="flex items-center gap-2">
                    <ClockIcon className="size-4" />
                    {formatDistanceToNow(new Date(session.createdAt), { addSuffix: true })}
                  </div>
                  <div className="flex items-center gap-2">
                    <UsersIcon className="size-4" />
                    {session.participant ? "2 participants" : "1 participant"}
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="size-4" />
                    Completed {new Date(session.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <div className="size-14 mx-auto mb-4 rounded-2xl bg-base-200 text-base-content/40 grid place-items-center">
                <HistoryIcon className="size-7" />
              </div>
              <p className="font-semibold mb-1">No sessions yet</p>
              <p className="text-sm text-base-content/60">Start your coding journey today!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecentSessions;
