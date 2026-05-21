import { motion } from "framer-motion";
import { Heart, Shield, Smile, Award } from "lucide-react";

const reasons = [
  {
    icon: Heart,
    title: "Save a life",
    text: "Millions of pets wait for homes each year. Your adoption directly opens space for another rescue.",
    color: "text-red-500 bg-red-50 dark:bg-red-950/40",
  },
  {
    icon: Shield,
    title: "Health-checked & ready",
    text: "Every pet here is vaccinated, dewormed, and given a full vet check before listing.",
    color: "text-brand-600 bg-brand-50 dark:bg-brand-950/40",
  },
  {
    icon: Smile,
    title: "Better mental health",
    text: "Studies show pet owners feel less stressed, sleep better, and report greater day-to-day joy.",
    color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
  },
  {
    icon: Award,
    title: "Lifelong companion",
    text: "Rescue pets famously bond fiercely with the families who give them a second chance.",
    color: "text-accent-600 bg-accent-50 dark:bg-accent-900/40",
  },
];

export const WhyAdopt = () => {
  return (
    <section id="about" className="bg-ink-50 dark:bg-ink-900/40 py-20">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="badge-brand">Why adopt</span>
          <h2 className="section-title mt-3">Adoption is love that changes both lives</h2>
          <p className="section-subtitle mx-auto">
            Choosing adoption isn't just kindness — it's a transformation for the
            pet who finds a family, and for the family who finds joy.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="card p-6 hover:-translate-y-1"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${r.color}`}>
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900 dark:text-ink-50">
                {r.title}
              </h3>
              <p className="mt-2 text-sm text-ink-600 dark:text-ink-400 leading-relaxed">
                {r.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
