import { ArrowRightIcon, Code2Icon, CrownIcon, LoaderIcon, RadioIcon, UsersIcon } from "lucide-react";
import { Link } from "react-router";
import { formatDifficulty, getDifficultyBadgeClass } from "../lib/utils";

function ActiveSessions({ sessions, isLoading, isUserInSession }) {
  return (
    <div className="lg:col-span-2 card bg-base-100 border border-base-300 h-full">
      <div className="card-body">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-lg bg-primary/10 text-primary grid place-items-center">
              <RadioIcon className="size-5" />
            </div>
            <h2 className="text-xl font-bold">Live sessions</h2>
          </div>

          <span className="badge badge-soft badge-success gap-1.5">
            <span className="size-1.5 rounded-full bg-success" />
            {sessions.length} active
          </span>
        </div>

        {/* SESSIONS LIST */}
        <div className="space-y-3 max-h-100 overflow-y-auto pr-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <LoaderIcon className="size-8 animate-spin text-primary" />
            </div>
          ) : sessions.length > 0 ? (
            sessions.map((session) => {
              const isMine = isUserInSession(session);
              const isFull = Boolean(session.participant) && !isMine;

              return (
                <div
                  key={session._id}
                  className="flex items-center gap-4 p-4 rounded-box border border-base-300 transition-colors hover:border-primary/40 hover:bg-base-200/60"
                >
                  <div className="relative size-11 shrink-0 rounded-lg bg-primary/10 text-primary grid place-items-center">
                    <Code2Icon className="size-5" />
                    <span className="absolute -top-1 -right-1 size-3 rounded-full bg-success border-2 border-base-100" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold truncate">{session.problem}</h3>
                      <span className={`badge badge-sm ${getDifficultyBadgeClass(session.difficulty)}`}>
                        {formatDifficulty(session.difficulty)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-base-content/60">
                      <span className="flex items-center gap-1.5">
                        <CrownIcon className="size-3.5" />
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
                      {isMine ? "Rejoin" : "Join"}
                      <ArrowRightIcon className="size-4" />
                    </Link>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-16">
              <div className="size-14 mx-auto mb-4 rounded-2xl bg-base-200 text-base-content/40 grid place-items-center">
                <RadioIcon className="size-7" />
              </div>
              <p className="font-semibold mb-1">No active sessions</p>
              <p className="text-sm text-base-content/60">Be the first to create one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ActiveSessions;
