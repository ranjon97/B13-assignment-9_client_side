import { Link } from "react-router-dom";

export const Logo = ({ className = "" }) => (
  <Link
    to="/"
    className={`group flex items-center gap-2 ${className}`}
    aria-label="PawHaven home"
  >
    <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-600 text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <circle cx="7" cy="9" r="1.8" />
        <circle cx="12" cy="6" r="1.8" />
        <circle cx="17" cy="9" r="1.8" />
        <circle cx="5" cy="13" r="1.4" />
        <circle cx="19" cy="13" r="1.4" />
        <path d="M12 10c-2.8 0-5 2-5 4.5 0 1.6 1.2 2.8 2.8 2.8.8 0 1.2-.4 2.2-.4s1.4.4 2.2.4c1.6 0 2.8-1.2 2.8-2.8 0-2.5-2.2-4.5-5-4.5z" />
      </svg>
    </span>
    <div className="flex flex-col leading-none">
      <span className="font-display text-lg font-bold text-ink-900 dark:text-ink-50">
        PawHaven
      </span>
      <span className="text-[10px] uppercase tracking-widest text-ink-500 dark:text-ink-400">
        Adopt · Love · Cherish
      </span>
    </div>
  </Link>
);
