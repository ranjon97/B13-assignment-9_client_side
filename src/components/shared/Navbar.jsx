import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, LayoutDashboard, LogOut, Heart } from "lucide-react";
import toast from "react-hot-toast";

import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "../../context/AuthContext";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/pets", label: "All Pets" },
];

const privateLinks = [
  { to: "/dashboard/my-requests", label: "My Requests" },
  { to: "/dashboard/add-pet", label: "Add Pet" },
];

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    setDropdownOpen(false);
    setMobileOpen(false);
    navigate("/");
  };

  const linkClasses = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-brand-600 dark:text-brand-400"
        : "text-ink-700 dark:text-ink-300 hover:text-brand-600 dark:hover:text-brand-400"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 dark:border-ink-800 bg-white/80 dark:bg-ink-950/80 backdrop-blur-lg">
      <nav className="container-page flex h-16 items-center justify-between">
        <Logo />

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {publicLinks.map((link) => (
            <NavLink key={link.to} to={link.to} end className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
          {user &&
            privateLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClasses}>
                {link.label}
              </NavLink>
            ))}
        </div>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="flex items-center gap-2 rounded-full p-1 pr-3 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
              >
                <img
                  src={
                    user.photoURL ||
                    `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                      user.name || user.email
                    )}`
                  }
                  alt={user.name}
                  className="h-8 w-8 rounded-full object-cover ring-2 ring-brand-100 dark:ring-ink-700"
                />
                <span className="text-sm font-medium text-ink-800 dark:text-ink-200 max-w-[120px] truncate">
                  {user.name || "User"}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-ink-500 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 shadow-card p-2"
                  >
                    <div className="px-3 py-2 border-b border-ink-100 dark:border-ink-800 mb-1">
                      <p className="text-sm font-medium text-ink-900 dark:text-ink-100 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-ink-500 truncate">{user.email}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <Link
                      to="/dashboard/wishlist"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800"
                    >
                      <Heart className="h-4 w-4" />
                      Wishlist
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/login" className="btn-primary">
              Login
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-ink-100 dark:border-ink-800"
          >
            <div className="container-page py-4 flex flex-col gap-1">
              {publicLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  onClick={() => setMobileOpen(false)}
                  className={linkClasses}
                >
                  {link.label}
                </NavLink>
              ))}
              {user && (
                <>
                  {privateLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={linkClasses}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                  <NavLink
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className={linkClasses}
                  >
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/dashboard/wishlist"
                    onClick={() => setMobileOpen(false)}
                    className={linkClasses}
                  >
                    Wishlist
                  </NavLink>
                </>
              )}
              <div className="pt-3 mt-2 border-t border-ink-100 dark:border-ink-800">
                {user ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-danger w-full"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
