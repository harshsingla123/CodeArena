import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { UserButton } from "@clerk/clerk-react";
import AppSidebar from "./AppSidebar";
import Logo from "./Logo";

// Layout for signed-in pages: a sidebar on large screens, a slide-out
// drawer with a top bar on small screens.
function AppShell({ children }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <div className="drawer lg:drawer-open">
      <input
        id="app-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={isDrawerOpen}
        onChange={(e) => setIsDrawerOpen(e.target.checked)}
      />

      <div className="drawer-content flex flex-col min-h-screen bg-base-200">
        {/* mobile top bar */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-3 flex items-center justify-between border-b border-base-content/10 bg-base-100/80 backdrop-blur-xl">
          <label
            htmlFor="app-drawer"
            className="btn btn-ghost btn-sm btn-square"
            aria-label="Open menu"
          >
            <MenuIcon className="size-5" />
          </label>
          <Logo />
          <UserButton />
        </header>

        <main className="flex-1">{children}</main>
      </div>

      <div className="drawer-side z-40">
        <label htmlFor="app-drawer" className="drawer-overlay" aria-label="Close menu" />
        <AppSidebar onNavigate={closeDrawer} />
      </div>
    </div>
  );
}

export default AppShell;
