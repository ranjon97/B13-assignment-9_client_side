import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    setSubmitting(true);
    // Demo: simulate subscribe
    setTimeout(() => {
      toast.success("You're on the list! Watch your inbox 💌");
      setEmail("");
      setSubmitting(false);
    }, 700);
  };

  return (
    <section className="container-page py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-accent-700 px-6 py-16 sm:px-12 lg:px-16"
      >
        {/* Decorative shapes */}
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-12 h-72 w-72 rounded-full bg-accent-300/20 blur-3xl" />
        <svg
          className="absolute top-6 right-8 h-16 w-16 text-white/15"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <circle cx="7" cy="9" r="1.8" />
          <circle cx="12" cy="6" r="1.8" />
          <circle cx="17" cy="9" r="1.8" />
          <circle cx="5" cy="13" r="1.4" />
          <circle cx="19" cy="13" r="1.4" />
          <path d="M12 10c-2.8 0-5 2-5 4.5 0 1.6 1.2 2.8 2.8 2.8.8 0 1.2-.4 2.2-.4s1.4.4 2.2.4c1.6 0 2.8-1.2 2.8-2.8 0-2.5-2.2-4.5-5-4.5z" />
        </svg>

        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              <Mail className="h-3.5 w-3.5" /> Stay in the loop
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              New pets, new stories — straight to your inbox.
            </h2>
            <p className="mt-3 text-white/85 leading-relaxed max-w-md">
              Weekly featured pets, care tips, and the occasional warm-fuzzy
              story. No spam, just love.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 sm:items-stretch"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/60" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full rounded-xl bg-white/15 backdrop-blur border border-white/25 pl-12 pr-4 py-3.5 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-brand-700 font-semibold px-6 py-3.5 hover:bg-brand-50 transition-colors disabled:opacity-60"
            >
              Subscribe <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};
