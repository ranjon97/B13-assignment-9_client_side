import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const stories = [
  {
    name: "The Rahman Family",
    pet: "Mochi · Labrador mix",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&q=80",
    quote:
      "Mochi walked into our home shy and quiet. Six months later, she's the heartbeat of the family. We can't imagine life without her muddy paws on the kitchen floor.",
  },
  {
    name: "Aisha & Daniel",
    pet: "Pepper · Tuxedo cat",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&q=80",
    quote:
      "Pepper picked us, honestly. She walked over, sat on Daniel's foot, and that was that. She's been our quiet little shadow ever since.",
  },
  {
    name: "Marcus Chen",
    pet: "Biscuit · Holland Lop",
    image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?w=600&q=80",
    quote:
      "I never thought a rabbit could change my routine, but Biscuit gets me out of bed every morning. He's the best decision I made all year.",
  },
];

export const SuccessStories = () => {
  return (
    <section id="stories" className="container-page py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="badge-brand">Happy endings</span>
        <h2 className="section-title mt-3">Stories that warmed our hearts</h2>
        <p className="section-subtitle mx-auto">
          Real families. Real pets. Real beginnings. These are the moments that
          keep us doing what we do.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {stories.map((s, i) => (
          <motion.article
            key={s.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card overflow-hidden group"
          >
            <div className="aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-800">
              <img
                src={s.image}
                alt={`${s.name} with ${s.pet}`}
                className="h-full w-full object-cover img-hover"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <Quote className="h-7 w-7 text-brand-500/60" />
              <p className="mt-3 text-sm text-ink-700 dark:text-ink-300 leading-relaxed">
                {s.quote}
              </p>
              <div className="mt-5 pt-4 border-t border-ink-100 dark:border-ink-800">
                <p className="font-display font-bold text-ink-900 dark:text-ink-50">
                  {s.name}
                </p>
                <p className="text-xs text-ink-500 mt-0.5">{s.pet}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};
