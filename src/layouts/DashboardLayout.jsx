import { useState } from "react";
import { NavLink, Outlet, Link, ScrollRestoration, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ListPlus,
  ClipboardList,
  PawPrint,
  Heart,
  LogOut,
  Menu,
  X,
  Home as HomeIcon,
} from "lucide-react";
import toast from "react-hot-toast";
import { Logo } from "../components/shared/Logo";
import { ThemeToggle } from "../components/shared/ThemeToggle";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/add-pet", label: "Add Pet", icon: ListPlus },
  { to: "/dashboard/my-listings", label: "My Listings", icon: PawPrint },
  { to: "/dashboard/my-requests", label: "My Requests", icon: ClipboardList },
  { to: "/dashboard/wishlist", label: "Wishlist", icon: Heart },
];

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300"
        : "text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
    }`;

  const Sidebar = ({ mobile = false }) => (
    <aside
      className={`${
        mobile ? "h-full" : "hidden lg:flex"
      } flex-col w-64 shrink-0 bg-white dark:bg-ink-900 border-r border-ink-100 dark:border-ink-800`}
    >
      <div className="h-16 flex items-center justify-between px-5 border-b border-ink-100 dark:border-ink-800">
        <Logo />
        {mobile && (
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={linkClass}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-ink-100 dark:border-ink-800 space-y-1">
        <Link to="/" className={linkClass({ isActive: false })}>
          <HomeIcon className="h-4 w-4" /> Back to Home
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-ink-50 dark:bg-ink-950">
      <Sidebar />

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "tween", duration: 0.25 }}
              className="relative h-full w-64"
            >
              <Sidebar mobile />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-ink-950/80 backdrop-blur-lg border-b border-ink-100 dark:border-ink-800 flex items-center justify-between px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="hidden lg:block">
            <h1 className="font-display text-lg font-bold text-ink-900 dark:text-ink-50">
              Dashboard
            </h1>
            <p className="text-xs text-ink-500">
              Welcome back, {user?.name?.split(" ")[0] || "friend"} 👋
            </p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <img
              src={
                user?.photoURL ||
                `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                  user?.name || user?.email || "U"
                )}`
              }
              alt={user?.name}
              className="h-9 w-9 rounded-full object-cover ring-2 ring-brand-100 dark:ring-ink-800"
            />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  );
};

export default DashboardLayout;
