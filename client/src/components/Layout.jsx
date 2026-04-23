import { NavLink, Outlet } from "react-router-dom";
import { Sparkles } from "lucide-react";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition ${
    isActive ? "text-stone-900" : "text-stone-500 hover:text-stone-800"
  }`;

export default function Layout() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white/60 backdrop-blur-sm">
        <nav className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4 sm:px-6">
          <NavLink to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
            <Sparkles className="h-4 w-4 text-amber-600" />
            IdeaForge
          </NavLink>
          <div className="flex items-center gap-5">
            <NavLink to="/generate" end className={linkClass}>Generate</NavLink>
            <NavLink to="/history" className={linkClass}>History</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}