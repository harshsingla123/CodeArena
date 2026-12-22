import { CheckIcon, LoaderIcon, PlusIcon, UsersIcon, XIcon } from "lucide-react";
import { PROBLEMS } from "../data/problems";
import { getDifficultyBadgeClass } from "../lib/utils";

function CreateSessionModal({
  isOpen,
  onClose,
  roomConfig,
  setRoomConfig,
  onCreateRoom,
  isCreating,
}) {
  const problems = Object.values(PROBLEMS);

  if (!isOpen) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-xl p-0 border border-base-300">
        {/* HEADER */}
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
          <div>
            <h3 className="font-bold text-xl">Create a new session</h3>
            <p className="text-sm text-base-content/60 mt-1">
              Pick the problem you and your partner will work on.
            </p>
          </div>
          <button
            className="btn btn-ghost btn-sm btn-square"
            onClick={onClose}
            aria-label="Close"
          >
            <XIcon className="size-5" />
          </button>
        </div>

        {/* PROBLEM PICKER */}
        <div className="px-6 space-y-2 max-h-80 overflow-y-auto" role="radiogroup">
          {problems.map((problem) => {
            const isSelected = roomConfig.problem === problem.title;

            return (
              <button
                key={problem.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() =>
                  setRoomConfig({
                    ...roomConfig,
                    problem: problem.title,
                    difficulty: problem.difficulty,
                  })
                }
                className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-colors ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-base-300 hover:border-primary/40"
                }`}
              >
                <span
                  className={`size-5 shrink-0 rounded-full border grid place-items-center ${
                    isSelected ? "bg-primary border-primary text-primary-content" : "border-base-300"
                  }`}
                >
                  {isSelected && <CheckIcon className="size-3.5" />}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-medium truncate">{problem.title}</span>
                  <span className="block text-xs text-base-content/60">{problem.category}</span>
                </span>
                <span className={`badge badge-sm ${getDifficultyBadgeClass(problem.difficulty)}`}>
                  {problem.difficulty}
                </span>
              </button>
            );
          })}
        </div>

        {/* PASSWORD */}
        <div className="px-6 mt-6">
          <label htmlFor="session-password" className="block text-sm font-medium mb-2">
            Session password
          </label>
          <input
            id="session-password"
            type="password"
            className="input w-full"
            value={roomConfig.password}
            onChange={(e) => setRoomConfig({ ...roomConfig, password: e.target.value })}
            autoComplete="new-password"
            minLength={6}
            maxLength={128}
            required
            aria-describedby="session-password-hint"
          />
          <p id="session-password-hint" className="text-xs text-base-content/60 mt-2">
            At least 6 characters. Share it with your partner so they can join. It can't be shown
            again later.
          </p>
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 mt-6 border-t border-base-300 bg-base-200/50">
          <span className="flex items-center gap-2 text-sm text-base-content/60">
            <UsersIcon className="size-4" />
            1-on-1 session · 2 people max
          </span>

          <div className="flex gap-2">
            <button className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button
              className="btn btn-primary gap-2"
              onClick={onCreateRoom}
              disabled={isCreating || !roomConfig.problem || roomConfig.password.length < 6}
            >
              {isCreating ? (
                <LoaderIcon className="size-5 animate-spin" />
              ) : (
                <PlusIcon className="size-5" />
              )}
              {isCreating ? "Creating..." : "Create"}
            </button>
          </div>
        </div>
      </div>
      <div className="modal-backdrop" onClick={onClose}></div>
    </div>
  );
}

export default CreateSessionModal;
