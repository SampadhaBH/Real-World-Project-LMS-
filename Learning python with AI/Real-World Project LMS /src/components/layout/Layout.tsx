import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiCode, FiGithub } from "react-icons/fi";

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" }
];

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-slate-50">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-slate-50 shadow-lg shadow-brand-600/40">
              <FiCode />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold tracking-tight">
                RealProject LMS
              </span>
              <span className="text-xs text-slate-400">
                Learn by shipping real apps
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            {navItems.map((item) => {
              const active = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`transition-colors ${
                    active
                      ? "text-slate-50"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-sm hover:border-brand-500 hover:text-slate-50 hover:bg-slate-900 transition-colors"
          >
            <FiGithub className="h-4 w-4" />
            Connect GitHub
          </a>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
      </main>

      <footer className="border-t border-slate-900/80 bg-slate-950/70">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-500 flex items-center justify-between">
          <span>Built for real-world, portfolio-ready projects.</span>
          <span>AI code review · Mentor feedback · GitHub-native</span>
        </div>
      </footer>
    </div>
  );
};

