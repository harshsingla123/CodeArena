import { CalendarIcon, ClockIcon, Code2Icon, HistoryIcon, UsersIcon } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { formatDifficulty, getDifficultyBadgeClass } from "../lib/utils";
import LoadError from "./LoadError";
import Reveal from "./Reveal";

function SessionCardSkeleton() {
  return (
    <div className="rounded-xl border border-base-content/10 p-5 space-y-4">
      <div className="flex gap-3">
        <div className="skeleton size-10 rounded-lg" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4" />
          <div className="skeleton h-3 w-1/3" />
        </div>
      </div>
      <div className="skeleton h-3 w-1/2" />
      <div className="skeleton h-3 w-2/5" />
    </div>
  );
}

function RecentSessions({ sessions, isLoading, isError, onRetry }) {
  return (
    <Reveal
      as="section"
      id="history"
      className="scroll-mt-20 rounded-2xl border border-base-content/10 bg-base-100"
    >
      <div className="flex items-center gap-3 px-6 py-5 border-b border-base-content/10">
        <div className="size-9 rounded-lg bg-secondary/10 text-secondary grid place-items-center">
          <HistoryIcon className="size-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Your past sessions</h2>
          <p className="text-sm text-base-content/50">Sessions you hosted or joined</p>
        </div>
      </div>

      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          <>
            <SessionCardSkeleton />
            <SessionCardSkeleton />
            <SessionCardSkeleton />
          </>
        ) : isError ? (
          <LoadError message="Couldn't load your past sessions" onRetry={onRetry} />
        ) : sessions.length > 0 ? (
          sessions.map((session) => (
            <div
              key={session._id}
              className="rounded-xl border border-base-content/10 p-5 transition-all duration-200 hover:border-secondary/40 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="size-10 shrink-0 rounded-lg bg-base-200 ring-1 ring-base-content/10 text-base-content/70 grid place-items-center">
                  <Code2Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold truncate mb-1">{session.problem}</h3>
                  <span className={`badge badge-sm ${getDifficultyBadgeClass(session.difficulty)}`}>
                    {formatDifficulty(session.difficulty)}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-sm text-base-content/55">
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
          <div className="col-span-full text-center py-14">
            <div className="relative size-16 mx-auto mb-5">
              <div className="absolute inset-0 rounded-2xl bg-secondary/20 blur-xl" />
              <div className="relative size-16 rounded-2xl bg-base-200 ring-1 ring-base-content/10 text-secondary grid place-items-center">
                <HistoryIcon className="size-7" />
              </div>
            </div>
            <p className="font-semibold mb-1">No sessions yet</p>
            <p className="text-sm text-base-content/55">Finished sessions will show up here.</p>
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default RecentSessions;
