import { NavLink } from "react-router-dom";
import { Moon, Sun, Archive } from "lucide-react";
import { useAppState } from "../../context/AppStateContext";

const tabs = [
  { to: "/marketplace", label: "Marketplace", no: "01" },
  { to: "/community", label: "Community Feed", no: "02" },
  { to: "/collection", label: "My Collection", no: "03" },
];

export function Navbar() {
  const { darkMode, toggleDarkMode } = useAppState();

  return (
    <header className="sticky top-0 z-40 border-b border-parchment-300 bg-parchment-50/95 backdrop-blur dark:border-ledger-800 dark:bg-ledger-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink to="/marketplace" className="flex items-center gap-2">
          <Archive size={22} className="text-brass-500" strokeWidth={1.6} />
          <span className="font-display text-lg font-semibold tracking-tight text-ink-900 dark:text-parchment-100">
            Collector's Hub
          </span>
        </NavLink>

        <button
          onClick={toggleDarkMode}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="flex items-center gap-1.5 rounded-md border border-parchment-300 px-2.5 py-1.5 text-xs text-sage-500 hover:text-ink-900 dark:border-ledger-700 dark:hover:text-parchment-100"
        >
          {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          <span className="hidden sm:inline">{darkMode ? "Light" : "Dark"}</span>
        </button>
      </div>

      <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-0 sm:px-6" aria-label="Primary">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "border-brass-500 text-ink-900 dark:text-parchment-100"
                  : "border-transparent text-sage-500 hover:text-ink-900 dark:hover:text-parchment-100"
              }`
            }
          >
            <span className="font-mono text-[10px] text-brass-500">{tab.no}</span>
            {tab.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
