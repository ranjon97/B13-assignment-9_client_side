import { motion } from "framer-motion";
import { Utensils, Activity, Stethoscope, Sparkles } from "lucide-react";

const tips = [
  {
    icon: Utensils,
    title: "Nourishment first",
    text: "Choose age-appropriate food. Measure portions. Fresh water always, in a clean bowl.",
  },
  {
    icon: Activity,
    title: "Play & move daily",
    text: "Daily walks, climbing trees, foraging toys — enrichment is as vital as food.",
  },
  {
    icon: Stethoscope,
    title: "Routine vet visits",
    text: "Annual check-ups, vaccinations on schedule, and parasite prevention save lives.",
  },
  {
    icon: Sparkles,
    title: "Patience & love",
    text: "New homes can feel overwhelming. Give your pet time, space, and consistent kindness.",
  },
];

export const PetCareTips = () => {
  return (
    <section id="tips" className="bg-ink-50 dark:bg-ink-900/40 py-20">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="badge-brand">Care guide</span>
          <h2 className="section-title mt-3">Bringing home a pet? Start here.</h2>
          <p className="section-subtitle mx-auto">
            Four small habits that turn a new arrival into a thriving member of
            your family.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tips.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative card p-6 overflow-hidden hover:-translate-y-1"
            >
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-brand-100/60 dark:bg-brand-950/40 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white shadow-soft">
                  <t.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink-900 dark:text-ink-50">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-ink-600 dark:text-ink-400 leading-relaxed">
                  {t.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
