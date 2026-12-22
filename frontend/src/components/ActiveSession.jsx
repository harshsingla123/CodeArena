import {
  ArrowRightIcon,
  Code2Icon,
  CrownIcon,
  LockIcon,
  PlusIcon,
  RadioIcon,
  UsersIcon,
} from "lucide-react";
import { Link } from "react-router";
import { formatDifficulty, getDifficultyBadgeClass } from "../lib/utils";
import LoadError from "./LoadError";
import Reveal from "./Reveal";

function SessionRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-base-content/10">
      <div className="skeleton size-11 rounded-lg shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-40" />
        <div className="skeleton h-3 w-24" />
      </div>
      <div className="skeleton h-8 w-20" />
    </div>
  );
}

function ActiveSessions({
  sessions,
  isLoading,
  isError,
  onRetry,
  isUserInSession,
  onCreateSession,
}) {
  return (
    <Reveal
      as="section"
      id="live"
      className="scroll-mt-20 rounded-2xl border border-base-content/10 bg-base-100"
    >
      {/* HEADER */}
      <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-base-content/10">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-lg bg-primary/10 text-primary grid place-items-center">
            <RadioIcon className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Live sessions</h2>
            <p className="text-sm text-base-content/50">Join a room or rejoin one of yours</p>
          </div>
        </div>

        {!isError && (
          <span className="badge badge-soft badge-success gap-1.5">
            <span className="size-1.5 rounded-full bg-success animate-pulse" />
            {sessions.length} active
          </span>
        )}
      </div>

      {/* LIST */}
      <div className="p-4 sm:p-6 space-y-3 max-h-[28rem] overflow-y-auto">
        {isLoading ? (
          <>
            <SessionRowSkeleton />
            <SessionRowSkeleton />
            <SessionRowSkeleton />
          </>
        ) : isError ? (
          <LoadError message="Couldn't load live sessions" onRetry={onRetry} />
        ) : sessions.length > 0 ? (
          sessions.map((session) => {
            const isMine = isUserInSession(session);
            const isFull = Boolean(session.participant) && !isMine;

            return (
              <div
                key={session._id}
                className="group flex items-center gap-4 p-4 rounded-xl border border-base-content/10 bg-base-100 transition-all duration-200 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5 hover:-translate-y-0.5"
              >
                <div className="relative size-11 shrink-0 rounded-lg bg-linear-to-br from-primary/20 to-secondary/20 text-primary ring-1 ring-primary/20 grid place-items-center">
                  <Code2Icon className="size-5" />
                  <span className="absolute -top-1 -right-1 size-3 rounded-full bg-success ring-2 ring-base-100" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold truncate">{session.problem}</h3>
                    <span
                      className={`badge badge-sm ${getDifficultyBadgeClass(session.difficulty)}`}
                    >
                      {formatDifficulty(session.difficulty)}
                    </span>
                    {isMine && <span className="badge badge-sm badge-ghost">Yours</span>}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-base-content/55">
                    <span className="flex items-center gap-1.5">
                      <CrownIcon className="size-3.5 text-warning" />
                      {session.host?.name}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <UsersIcon className="size-3.5" />
                      {session.participant ? "2/2" : "1/2"}
                    </span>
                  </div>
                </div>

                {isFull ? (
                  <button className="btn btn-sm btn-disabled">Full</button>
                ) : (
                  <Link to={`/session/${session._id}`} className="btn btn-primary btn-sm gap-1.5">
                    {!isMine && <LockIcon className="size-3.5" aria-hidden="true" />}
                    {isMine ? "Rejoin" : "Join"}
                    {!isMine && <span className="sr-only">(password required)</span>}
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-14">
            <div className="relative size-16 mx-auto mb-5">
              <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl" />
              <div className="relative size-16 rounded-2xl bg-base-200 ring-1 ring-base-content/10 text-primary grid place-items-center">
                <RadioIcon className="size-7" />
              </div>
            </div>
            <p className="font-semibold mb-1">No live sessions right now</p>
            <p className="text-sm text-base-content/55 mb-5">Be the first to open a room.</p>
            {onCreateSession && (
              <button onClick={onCreateSession} className="btn btn-primary btn-sm gap-2">
                <PlusIcon className="size-4" />
                Create session
              </button>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default ActiveSessions;
