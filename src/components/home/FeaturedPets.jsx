import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { api } from "../../utils/api";
import { PetCard } from "../pets/PetCard";
import { Spinner } from "../shared/LoadingScreen";

export const FeaturedPets = () => {
  const { data: pets = [], isLoading } = useQuery({
    queryKey: ["featured-pets"],
    queryFn: async () => {
      const { data } = await api.get("/api/pets/featured");
      return data;
    },
  });

  return (
    <section id="featured" className="container-page py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <span className="badge-brand">Featured</span>
          <h2 className="section-title mt-3">Meet our newest friends</h2>
          <p className="section-subtitle">
            Each one was chosen for their loving temperament. Click through to
            read their story.
          </p>
        </div>
        <Link
          to="/pets"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 group"
        >
          View all pets
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>

      <div className="mt-10">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : pets.length === 0 ? (
          <p className="text-center py-12 text-ink-500">
            No pets available yet. Be the first to list one!
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pets.slice(0, 6).map((pet, idx) => (
              <PetCard key={pet._id} pet={pet} index={idx} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
