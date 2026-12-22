import { ArrowLeftIcon, Loader2Icon, LockIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { useJoinSession } from "../hooks/useSessions";

function JoinSessionForm({ session, onJoined }) {
  const [password, setPassword] = useState("");
  const { mutate, isPending, isSuccess, error } = useJoinSession();
  // Stay busy after success until the refetched session swaps this form for the room.
  const isJoining = isPending || isSuccess;
  const isFull = Boolean(session.participant) && !isJoining;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isJoining) return;
    mutate({ id: session._id, password }, { onSuccess: onJoined });
  };

  return (
    <div className="w-full max-w-md p-6 rounded-2xl border border-base-300 bg-base-100">
      <div className="size-11 mb-4 rounded-lg bg-primary/10 text-primary grid place-items-center">
        <LockIcon className="size-5" />
      </div>
      <h1 className="text-xl font-bold">
        {isFull ? "This session is full" : "Enter the session password"}
      </h1>
      <p className="text-sm text-base-content/60 mt-1">
        {isFull
          ? "Another participant has already joined."
          : `Ask ${session.host?.name || "the host"} for the password to join.`}
      </p>

      {!isFull && (
        <form onSubmit={handleSubmit} className="mt-5">
          <label htmlFor="session-password" className="block text-sm font-medium mb-1.5">
            Password
          </label>
          <input
            id="session-password"
            type="password"
            autoComplete="off"
            autoFocus
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "session-password-error" : undefined}
            className={`input w-full ${error ? "input-error" : ""}`}
          />
          {error && (
            <p id="session-password-error" role="alert" className="text-sm text-error mt-2">
              {error.response?.data?.message || "Failed to join session"}
            </p>
          )}
          <button type="submit" disabled={isJoining} className="btn btn-primary w-full gap-2 mt-4">
            {isJoining && <Loader2Icon className="size-4 animate-spin" />}
            {isJoining ? "Joining..." : "Join session"}
          </button>
        </form>
      )}

      <Link to="/dashboard" className="btn btn-ghost btn-sm gap-2 mt-4">
        <ArrowLeftIcon className="size-4" />
        Back to dashboard
      </Link>
    </div>
  );
}

export default JoinSessionForm;
