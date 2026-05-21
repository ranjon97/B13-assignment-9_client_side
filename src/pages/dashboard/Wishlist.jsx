import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Heart, MapPin, X, Eye } from "lucide-react";
import toast from "react-hot-toast";

import { api } from "../../utils/api";
import { Spinner } from "../../components/shared/LoadingScreen";
import { EmptyState } from "../../components/ui/EmptyState";

const Wishlist = () => {
  const qc = useQueryClient();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["wishlist"],
    queryFn: async () => (await api.get("/api/wishlist")).data,
  });

  const handleRemove = async (petId) => {
    try {
      await api.delete(`/api/wishlist/${petId}`);
      toast.success("Removed from wishlist");
      qc.invalidateQueries({ queryKey: ["wishlist"] });
    } catch {
      toast.error("Could not remove");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-50">
          My Wishlist
        </h1>
        <p className="text-ink-500 dark:text-ink-400 mt-1">
          Pets you've saved to revisit later.
        </p>
      </motion.div>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Add pets to your wishlist from the All Pets page or any pet card."
          action={
            <Link to="/pets" className="btn-primary">
              Browse pets
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, idx) => {
            const p = item.petSnapshot || {};
            return (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="card overflow-hidden group hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-800">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover img-hover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(item.petId)}
                    aria-label="Remove from wishlist"
                    className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 dark:bg-ink-900/90 backdrop-blur text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  <span className="absolute top-3 left-3 badge-brand backdrop-blur bg-white/90 dark:bg-ink-900/90">
                    {p.species}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-ink-900 dark:text-ink-50">
                      {p.name}
                    </h3>
                    <span className="text-sm font-semibold text-brand-600">
                      ${p.adoptionFee || 0}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
                    {p.breed || "Mixed breed"}
                  </p>
                  {p.location && (
                    <p className="mt-2 flex items-center gap-1 text-xs text-ink-500">
                      <MapPin className="h-3 w-3" /> {p.location}
                    </p>
                  )}
                  <Link
                    to={`/pets/${item.petId}`}
                    className="btn-primary w-full mt-4 !py-2"
                  >
                    <Eye className="h-4 w-4" /> View Details
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
