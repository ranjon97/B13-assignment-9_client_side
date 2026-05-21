import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden hero-mesh">
      <div className="container-page py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-ink-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300 border border-brand-100 dark:border-ink-800 shadow-soft">
              <Sparkles className="h-3.5 w-3.5" />
              Trusted by 10,000+ loving families
            </span>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-ink-900 dark:text-ink-50">
              Find a friend who'll{" "}
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">
                  stay forever
                </span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-brand-100 dark:bg-brand-950/60 -z-0" />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-ink-600 dark:text-ink-300 leading-relaxed">
              Every paw deserves a home. Browse pets from trusted shelters and
              caring owners — and bring home a companion who fits right into
              your life.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/pets" className="btn-primary !px-6 !py-3 text-base">
                Adopt Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#featured" className="btn-secondary !px-6 !py-3 text-base">
                Browse Featured
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { value: "2,400+", label: "Pets adopted" },
                { value: "150+", label: "Partner shelters" },
                { value: "4.9★", label: "Average rating" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold text-ink-900 dark:text-ink-50">
                    {s.value}
                  </p>
                  <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="relative"
          >
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="overflow-hidden rounded-3xl shadow-card aspect-[4/5]"
                >
                  <img
                    src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80"
                    alt="Happy golden retriever"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="overflow-hidden rounded-3xl shadow-card aspect-square"
                >
                  <img
                    src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&q=80"
                    alt="Curious cat"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 pt-8">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="overflow-hidden rounded-3xl shadow-card aspect-square"
                >
                  <img
                    src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80"
                    alt="Friendly puppy"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  className="overflow-hidden rounded-3xl shadow-card aspect-[4/5]"
                >
                  <img
                    src="https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=600&q=80"
                    alt="Sweet rabbit"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 -left-4 sm:left-8 bg-white dark:bg-ink-900 rounded-2xl p-4 shadow-card border border-ink-100 dark:border-ink-800 flex items-center gap-3"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/50 text-red-500">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <div>
                <p className="text-xs text-ink-500">This week</p>
                <p className="text-sm font-semibold text-ink-900 dark:text-ink-50">
                  48 pets found homes
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
