import { NavLink } from "react-router";
import { ArrowRightIcon, BookOpenIcon, LayoutDashboardIcon } from "lucide-react";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

const NAV_LINKS = [
  { to: "/problems", label: "Problems", icon: BookOpenIcon },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-base-content/10 bg-base-100/70 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
        <Logo />

        <div className="flex items-center gap-1 sm:gap-2">
          <SignedIn>
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `btn btn-sm gap-2 ${
                      isActive ? "btn-primary btn-soft" : "btn-ghost text-base-content/70"
                    }`
                  }
                >
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </NavLink>
              );
            })}
          </SignedIn>

          <ThemeToggle />

          <SignedIn>
            <div className="ml-1 flex items-center">
              <UserButton />
            </div>
          </SignedIn>

          <SignedOut>
            <SignInButton
              mode="modal"
              fallbackRedirectUrl="/dashboard"
              signUpFallbackRedirectUrl="/dashboard"
            >
              <button className="btn btn-primary btn-sm gap-2">
                Get started
                <ArrowRightIcon className="size-4" />
              </button>
            </SignInButton>
          </SignedOut>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
