import { useUser } from "@clerk/clerk-react";
import { PlusIcon } from "lucide-react";

function WelcomeSection({ onCreateSession }) {
  const { user } = useUser();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
      <div>
        <p className="text-sm font-medium text-primary mb-1">Dashboard</p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Welcome back, {user?.firstName || "there"}!
        </h1>
        <p className="mt-2 text-base-content/60">Ready to level up your coding skills?</p>
      </div>

      <button onClick={onCreateSession} className="btn btn-primary gap-2 self-start sm:self-auto">
        <PlusIcon className="size-5" />
        Create session
      </button>
    </div>
  );
}

export default WelcomeSection;
