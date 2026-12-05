import { Link } from "react-router";
import {
  ArrowRightIcon,
  BookOpenIcon,
  Code2Icon,
  MessageSquareIcon,
  PlayIcon,
  SparklesIcon,
  UserPlusIcon,
  VideoIcon,
  ZapIcon,
} from "lucide-react";
import { SignInButton, SignedIn, SignedOut } from "@clerk/clerk-react";
import Navbar from "../components/Navbar";
import Logo from "../components/Logo";
import Reveal from "../components/Reveal";
import AppMockup from "../components/AppMockup";
import { LANGUAGE_CONFIG, PROBLEMS } from "../data/problems";

const PROBLEM_COUNT = Object.keys(PROBLEMS).length;
const LANGUAGES = Object.values(LANGUAGE_CONFIG);

const STEPS = [
  {
    icon: PlayIcon,
    title: "Create a session",
    text: "Pick a problem from the library and open a private room in one click.",
  },
  {
    icon: UserPlusIcon,
    title: "Invite a partner",
    text: "Your room appears on the dashboard so a partner can join instantly.",
  },
  {
    icon: Code2Icon,
    title: "Code and talk",
    text: "Solve together over video and chat, then run your code to check it.",
  },
];

const TECH = ["React", "Monaco Editor", "Stream Video", "Clerk", "MongoDB", "Piston"];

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
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <Link to="/dashboard" className={className}>
          Go to dashboard
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </SignedIn>
    </>
  );
}

function BentoCard({ icon, title, text, className = "", children, delay = 0 }) {
  const Icon = icon;
  return (
    <Reveal
      delay={delay}
      className={`group relative overflow-hidden rounded-2xl glass-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 ${className}`}
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-primary/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative">
        <div className="size-11 rounded-xl bg-linear-to-br from-primary/20 to-secondary/20 text-primary ring-1 ring-primary/20 grid place-items-center mb-5">
          <Icon className="size-5" />
        </div>
        <h3 className="font-semibold text-lg mb-1.5">{title}</h3>
        <p className="text-base-content/65 leading-relaxed">{text}</p>
        {children}
      </div>
    </Reveal>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-base-100 overflow-x-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative">
        {/* background: grid + glows */}
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <div
          className="absolute -top-40 left-1/2 -translate-x-[70%] size-[36rem] rounded-full bg-primary/25 blur-[120px] animate-float"
          aria-hidden="true"
        />
        <div
          className="absolute top-20 left-1/2 translate-x-[10%] size-[30rem] rounded-full bg-secondary/20 blur-[120px] animate-float [animation-delay:-4s]"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-sm text-base-content/80">
              <SparklesIcon className="size-4 text-primary" />
              Live video interview rooms
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-8 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
              Ace your next
              <br />
              <span className="text-gradient animate-shimmer">technical interview</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 text-lg sm:text-xl text-base-content/65 leading-relaxed max-w-2xl mx-auto">
              Practice with a partner in a real interview room: a shared problem, a live code
              editor, and face-to-face video, all in one screen.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-10 flex flex-wrap justify-center gap-3">
            <PrimaryCTA
              signedOutLabel="Start practicing"
              className="group btn btn-primary btn-lg gap-2 shadow-lg shadow-primary/30"
            />
            <a href="#how-it-works" className="btn btn-lg glass-panel hover:bg-base-content/5">
              See how it works
            </a>
          </Reveal>

          <Reveal
            delay={320}
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-base-content/55"
          >
            <span>
              <strong className="text-base-content font-semibold">{PROBLEM_COUNT}</strong> practice
              problems
            </span>
            <span className="hidden sm:inline text-base-content/20">•</span>
            <span>
              <strong className="text-base-content font-semibold">{LANGUAGES.length}</strong>{" "}
              languages
            </span>
            <span className="hidden sm:inline text-base-content/20">•</span>
            <span>
              <strong className="text-base-content font-semibold">1:1</strong> video rooms
            </span>
          </Reveal>

          <Reveal delay={200} className="mt-16">
            <AppMockup />
          </Reveal>
        </div>
      </section>

      {/* TECH STRIP */}
      <section className="border-y border-base-content/10 bg-base-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-base-content/40 shrink-0">
            Built with
          </p>
          <ul className="flex flex-wrap justify-center sm:justify-start gap-x-8 gap-y-2">
            {TECH.map((name) => (
              <li key={name} className="font-mono text-sm text-base-content/50">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FEATURES (bento) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-primary mb-3">Everything in one room</p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Built for real interview practice
          </h2>
          <p className="mt-4 text-lg text-base-content/65">
            No tab switching. The problem, the editor, and your partner sit side by side.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          <BentoCard
            className="md:col-span-2"
            icon={VideoIcon}
            title="Face-to-face video"
            text="HD video and audio with screen sharing, so it feels like the real thing."
          >
            <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
              {[
                ["You", "from-emerald-600 to-teal-800"],
                ["Partner", "from-sky-600 to-indigo-800"],
              ].map(([label, tone]) => (
                <div
                  key={label}
                  className={`relative aspect-video rounded-xl bg-linear-to-br ${tone} ring-1 ring-white/10`}
                >
                  <span className="absolute bottom-2 left-2 rounded-md bg-black/50 px-2 py-0.5 text-xs text-white">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </BentoCard>

          <BentoCard
            delay={80}
            icon={ZapIcon}
            title="Run code instantly"
            text="Execute your solution in the browser and see the output in seconds."
          >
            <div className="mt-6 flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang.name}
                  className="flex items-center gap-1.5 rounded-lg bg-base-content/5 px-2.5 py-1.5 text-xs"
                >
                  <img src={lang.icon} alt="" className="size-4" />
                  {lang.name}
                </span>
              ))}
            </div>
          </BentoCard>

          <BentoCard
            delay={80}
            icon={Code2Icon}
            title="A real code editor"
            text="Monaco, the editor behind VS Code, with syntax highlighting and starter code."
          />

          <BentoCard
            delay={160}
            icon={MessageSquareIcon}
            title="Built-in chat"
            text="Share hints, links, and snippets without leaving the room."
          />

          <BentoCard
            delay={240}
            icon={BookOpenIcon}
            title="Curated problems"
            text="Classic interview questions with examples, constraints, and automatic checks."
          >
            <div className="mt-6 space-y-2">
              {[
                ["Easy", "bg-success", "w-3/5"],
                ["Medium", "bg-warning", "w-2/5"],
              ].map(([label, color, width]) => (
                <div key={label} className="flex items-center gap-3 text-xs">
                  <span className="w-14 text-base-content/60">{label}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-base-content/10">
                    <div className={`h-full rounded-full ${color} ${width}`} />
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="relative scroll-mt-16 border-t border-base-content/10 bg-base-200/50"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary mb-3">How it works</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Up and running in three steps
            </h2>
          </Reveal>

          <ol className="relative grid md:grid-cols-3 gap-10">
            {/* connecting line */}
            <div
              className="hidden md:block absolute top-7 left-[16%] right-[16%] h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
              aria-hidden="true"
            />
            {STEPS.map(({ icon, title, text }, idx) => {
              const Icon = icon;
              return (
                <Reveal as="li" key={title} delay={idx * 120} className="relative text-center">
                  <div className="relative mx-auto mb-6 size-14 rounded-2xl bg-linear-to-br from-primary to-secondary text-primary-content grid place-items-center shadow-lg shadow-primary/30">
                    <Icon className="size-6" />
                    <span className="absolute -top-2 -right-2 size-6 rounded-full bg-base-100 border border-base-content/10 text-base-content text-xs font-bold grid place-items-center">
                      {idx + 1}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{title}</h3>
                  <p className="text-base-content/65 max-w-xs mx-auto">{text}</p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <Reveal className="relative overflow-hidden rounded-3xl border border-base-content/10 px-6 py-16 sm:px-16 text-center">
          <div
            className="absolute inset-0 bg-linear-to-br from-primary/20 via-base-100 to-secondary/20"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Ready for your next interview?
            </h2>
            <p className="mt-4 text-lg text-base-content/65 max-w-xl mx-auto">
              Open a room, invite a friend, and start solving together in under a minute.
            </p>
            <div className="mt-8 flex justify-center">
              <PrimaryCTA
                signedOutLabel="Get started"
                className="group btn btn-primary btn-lg gap-2 shadow-lg shadow-primary/30"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-base-content/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <Logo />
            <p className="text-sm text-base-content/50">Practice technical interviews together.</p>
          </div>
          <div className="flex items-center gap-6 text-sm text-base-content/60">
            <Link to="/problems" className="hover:text-base-content transition-colors">
              Problems
            </Link>
            <Link to="/dashboard" className="hover:text-base-content transition-colors">
              Dashboard
            </Link>
            <a
              href="https://github.com/harshsingla123/CodeArena"
              target="_blank"
              rel="noreferrer"
              className="hover:text-base-content transition-colors"
            >
              GitHub
            </a>
          </div>
          <p className="text-sm text-base-content/40">© {new Date().getFullYear()} CodeArena</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
