import { Link } from "react-router";
import {
  ArrowRightIcon,
  CheckIcon,
  Code2Icon,
  MessageSquareIcon,
  PlayIcon,
  UserPlusIcon,
  VideoIcon,
} from "lucide-react";
import { SignInButton, SignedIn, SignedOut } from "@clerk/clerk-react";
import Navbar from "../components/Navbar";
import { LANGUAGE_CONFIG, PROBLEMS } from "../data/problems";

const FEATURES = [
  {
    icon: VideoIcon,
    title: "HD video calls",
    text: "Talk face to face while you solve, just like a real interview.",
  },
  {
    icon: Code2Icon,
    title: "Built-in code editor",
    text: "Write and run JavaScript, Python, or Java right in the browser.",
  },
  {
    icon: MessageSquareIcon,
    title: "Session chat",
    text: "Share hints, links, and snippets without leaving the room.",
  },
];

const STEPS = [
  {
    icon: PlayIcon,
    title: "Create a session",
    text: "Pick a problem from the library and open a room.",
  },
  {
    icon: UserPlusIcon,
    title: "Invite a partner",
    text: "Your session appears on the dashboard for a partner to join.",
  },
  {
    icon: Code2Icon,
    title: "Code and talk",
    text: "Solve together over video and chat, then run your code.",
  },
];

const STATS = [
  { value: Object.keys(PROBLEMS).length, label: "Practice problems" },
  { value: Object.keys(LANGUAGE_CONFIG).length, label: "Languages" },
  { value: "1:1", label: "Live sessions" },
];

// Sends signed-out visitors to sign in, and signed-in users to the dashboard.
function PrimaryCTA({ signedOutLabel, className }) {
  return (
    <>
      <SignedOut>
        <SignInButton
          mode="modal"
          fallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/dashboard"
        >
          <button className={className}>
            {signedOutLabel}
            <ArrowRightIcon className="size-5" />
          </button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <Link to="/dashboard" className={className}>
          Go to dashboard
          <ArrowRightIcon className="size-5" />
        </Link>
      </SignedIn>
    </>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-base-100">
      <Navbar />

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="badge badge-soft badge-primary gap-2 py-3">
              <span className="size-1.5 rounded-full bg-primary animate-pulse" />
              Real-time interview practice
            </div>

            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Code together,
              <br />
              <span className="text-primary">learn together.</span>
            </h1>

            <p className="text-lg text-base-content/70 leading-relaxed max-w-xl">
              Practice technical interviews with a partner. Pick a problem, jump on a video call,
              and solve it side by side in a shared coding room.
            </p>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-base-content/80">
              {["Live video and chat", "In-browser code editor", "JavaScript, Python, Java"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckIcon className="size-4 text-primary" />
                    {item}
                  </li>
                ),
              )}
            </ul>

            <div className="flex flex-wrap gap-3">
              <PrimaryCTA
                signedOutLabel="Start coding now"
                className="btn btn-primary btn-lg gap-2"
              />
              <a href="#how-it-works" className="btn btn-ghost btn-lg">
                How it works
              </a>
            </div>

            <dl className="flex flex-wrap gap-10 pt-4 border-t border-base-300">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-sm text-base-content/60">{stat.label}</dt>
                  <dd className="text-3xl font-bold font-mono">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div
              className="absolute inset-16 rounded-full bg-primary/15 blur-3xl"
              aria-hidden="true"
            />
            <img
              src="/hero.png"
              alt="A developer writing code at a desk"
              className="relative w-full max-w-lg mx-auto"
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-base-200 border-y border-base-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Everything you need in one room
            </h2>
            <p className="text-lg text-base-content/70">
              No switching between tabs: the problem, the editor, and your partner sit side by side.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map(({ icon, title, text }) => {
              const Icon = icon;
              return (
                <div
                  key={title}
                  className="rounded-box border border-base-300 bg-base-100 p-6 transition-colors hover:border-primary/40"
                >
                  <div className="size-11 rounded-lg bg-primary/10 text-primary grid place-items-center mb-5">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1.5">{title}</h3>
                  <p className="text-base-content/70">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 py-20 scroll-mt-16">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12 text-center">
          Up and running in three steps
        </h2>

        <ol className="grid md:grid-cols-3 gap-8">
          {STEPS.map(({ icon, title, text }, idx) => {
            const Icon = icon;
            return (
              <li key={title} className="text-center">
                <div className="relative mx-auto mb-5 size-14 rounded-2xl bg-primary text-primary-content grid place-items-center">
                  <Icon className="size-6" />
                  <span className="absolute -top-2 -right-2 size-6 rounded-full bg-base-100 border border-base-300 text-base-content text-xs font-bold grid place-items-center">
                    {idx + 1}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-1.5">{title}</h3>
                <p className="text-base-content/70 max-w-xs mx-auto">{text}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 flex justify-center">
          <PrimaryCTA signedOutLabel="Get started" className="btn btn-primary gap-2" />
        </div>
      </section>

      <footer className="border-t border-base-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-sm text-base-content/60">
          CodeArena · Practice technical interviews together
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
