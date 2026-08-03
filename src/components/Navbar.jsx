import React from "react";
import { NavLink } from "react-router-dom";

const linkBase =
  "relative px-1 py-2 text-sm font-medium tracking-wide transition-colors";

export default function Navbar() {
  return (
    <header className="border-b border-ink-900/10">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between">
        <NavLink to="/" className="flex items-baseline gap-2 group">
          <span className="font-display text-2xl italic text-ink-950">Lingo</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal-600">
            /translate /generate
          </span>
        </NavLink>

        <nav className="flex items-center gap-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? "text-signal-600" : "text-ink-700 hover:text-ink-950"}`
            }
          >
            {({ isActive }) => (
              <>
                Translator
                {isActive && (
                  <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-signal-500 rounded-full" />
                )}
              </>
            )}
          </NavLink>
          <NavLink
            to="/random-string"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? "text-signal-600" : "text-ink-700 hover:text-ink-950"}`
            }
          >
            {({ isActive }) => (
              <>
                Random Strings
                {isActive && (
                  <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-signal-500 rounded-full" />
                )}
              </>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
