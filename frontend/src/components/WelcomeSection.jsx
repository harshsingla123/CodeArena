import { useUser } from "@clerk/clerk-react";
import { PlusIcon } from "lucide-react";
import Reveal from "./Reveal";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function WelcomeSection({ onCreateSession }) {
  const { user } = useUser();
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <Reveal className="relative overflow-hidden rounded-2xl border border-base-content/10 bg-base-100 p-6 sm:p-8">
      <div className="absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
      <div
        className="absolute -top-24 -right-16 size-72 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 right-40 size-64 rounded-full bg-secondary/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-sm text-base-content/50">{today}</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight">
            {getGreeting()}, <span className="text-gradient">{user?.firstName || "there"}</span>
          </h1>
          <p className="mt-2 text-base-content/60">
            Ready to level up? Start a session or jump into a live one.
          </p>
        </div>

        <button
          onClick={onCreateSession}
          className="btn btn-primary gap-2 shadow-lg shadow-primary/25 self-start sm:self-auto"
        >
          <PlusIcon className="size-5" />
          Create session
        </button>
      </div>
    </Reveal>
  );
}

export default WelcomeSection;
