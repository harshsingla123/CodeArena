import { Link, useLocation, useNavigate } from "react-router";
import { UserButton, useUser } from "@clerk/clerk-react";
import {
  BookOpenIcon,
  HistoryIcon,
  HomeIcon,
  LayoutDashboardIcon,
  PlusIcon,
  RadioIcon,
} from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { useActiveSessions } from "../hooks/useSessions";

const WORKSPACE_LINKS = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboardIcon },
  { to: "/dashboard#live", label: "Live sessions", icon: RadioIcon, showLiveCount: true },
  { to: "/dashboard#history", label: "History", icon: HistoryIcon },
  { to: "/problems", label: "Problems", icon: BookOpenIcon },
];

function isLinkActive(to, location) {
  const [path, hash = ""] = to.split("#");
  const currentHash = location.hash.replace("#", "");
  return location.pathname === path && currentHash === hash;
}

function SidebarLink({ to, label, icon, badge, isActive, onNavigate }) {
  const Icon = icon;
  return (
    <li>
      <Link
        to={to}
        onClick={onNavigate}
        className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          isActive
            ? "bg-primary/10 text-primary"
            : "text-base-content/65 hover:bg-base-content/5 hover:text-base-content"
        }`}
      >
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-full bg-primary" />
        )}
        <Icon className="size-[18px]" />
        <span className="flex-1">{label}</span>
        {badge > 0 && (
          <span className="badge badge-xs badge-soft badge-success font-mono">{badge}</span>
        )}
      </Link>
    </li>
  );
}

function AppSidebar({ onNavigate }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const { data } = useActiveSessions();
  const liveCount = data?.sessions?.length || 0;

  const handleNewSession = () => {
    onNavigate?.();
    navigate("/dashboard?new=1");
  };

  return (
    <aside className="w-64 min-h-full flex flex-col bg-base-100 border-r border-base-content/10">
      <div className="h-16 px-5 flex items-center border-b border-base-content/10">
        <Logo onClick={onNavigate} />
      </div>

      <div className="p-4">
        <button
          onClick={handleNewSession}
          className="btn btn-primary w-full gap-2 shadow-md shadow-primary/25"
        >
          <PlusIcon className="size-4" />
          New session
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-6" aria-label="Main">
        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-base-content/40">
            Workspace
          </p>
          <ul className="space-y-0.5">
            {WORKSPACE_LINKS.map((link) => (
              <SidebarLink
                key={link.to}
                to={link.to}
                label={link.label}
                icon={link.icon}
                badge={link.showLiveCount ? liveCount : 0}
                isActive={isLinkActive(link.to, location)}
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        </div>

        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-base-content/40">
            General
          </p>
          <ul className="space-y-0.5">
            <SidebarLink
              to="/"
              label="Home page"
              icon={HomeIcon}
              isActive={false}
              onNavigate={onNavigate}
            />
          </ul>
        </div>
      </nav>

      {/* user */}
      <div className="m-3 flex items-center gap-3 rounded-xl border border-base-content/10 bg-base-200/60 p-2.5">
        <UserButton />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium truncate">
            {user?.fullName || user?.username || "You"}
          </p>
          <p className="text-xs text-base-content/50 truncate">
            {user?.primaryEmailAddress?.emailAddress}
          </p>
        </div>
        <ThemeToggle />
      </div>
    </aside>
  );
}

export default AppSidebar;
