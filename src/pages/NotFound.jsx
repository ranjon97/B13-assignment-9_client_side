import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, PawPrint } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 hero-mesh">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-accent-600 text-white shadow-card"
        >
          <PawPrint className="h-12 w-12" />
        </motion.div>

        <h1 className="mt-8 font-display text-7xl sm:text-8xl font-extrabold bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="mt-3 font-display text-2xl font-bold text-ink-900 dark:text-ink-50">
          Looks like this page wandered off
        </h2>
        <p className="mt-3 text-ink-600 dark:text-ink-400">
          The page you're looking for may have moved, or maybe a curious cat
          knocked it off the table. Let's get you back home.
        </p>

        <Link to="/" className="btn-primary mt-8 !px-6 !py-3 text-base">
          <Home className="h-4 w-4" /> Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
