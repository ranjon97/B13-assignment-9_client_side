import { motion } from "framer-motion";
import { Search, MessageCircle, Home as HomeIcon } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Search,
    title: "Browse & shortlist",
    text: "Use filters to narrow by species, breed, age, or location. Save favorites to your wishlist as you go.",
  },
  {
    num: "02",
    icon: MessageCircle,
    title: "Send a request",
    text: "Found the one? Send a short adoption message with a pickup date. The current caretaker reviews it.",
  },
  {
    num: "03",
    icon: HomeIcon,
    title: "Welcome them home",
    text: "Once approved, coordinate handover, sign the care papers, and start your new chapter together.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how" className="container-page py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="badge-brand">How it works</span>
        <h2 className="section-title mt-3">Three simple steps to your new best friend</h2>
        <p className="section-subtitle mx-auto">
          We've kept the process light and clear — so you can focus on the part
          that matters most: meeting your pet.
        </p>
      </motion.div>

      <div className="mt-14 relative">
        {/* Connecting line (desktop only) */}
        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px border-t-2 border-dashed border-brand-200 dark:border-brand-800" />

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center"
            >
              <div className="relative mx-auto inline-flex h-24 w-24 items-center justify-center rounded-full bg-white dark:bg-ink-900 border-2 border-brand-200 dark:border-brand-800 shadow-card">
                <s.icon className="h-10 w-10 text-brand-600" />
                <span className="absolute -top-2 -right-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white text-xs font-bold shadow-soft">
                  {s.num}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-ink-900 dark:text-ink-50">
                {s.title}
              </h3>
              <p className="mt-3 text-sm text-ink-600 dark:text-ink-400 leading-relaxed max-w-xs mx-auto">
                {s.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
