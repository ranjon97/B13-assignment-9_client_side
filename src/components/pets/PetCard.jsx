import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Tag, Heart } from "lucide-react";
import toast from "react-hot-toast";
import { api } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

export const PetCard = ({ pet, index = 0, showWishlist = true, onWishlistChange }) => {
  const { user } = useAuth();

  const handleAddToWishlist = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please log in to use the wishlist");
      return;
    }
    try {
      await api.post("/api/wishlist", { petId: pet._id });
      toast.success("Added to wishlist 💚");
      onWishlistChange?.();
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not add to wishlist";
      toast.error(msg);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3), ease: "easeOut" }}
      className="card group overflow-hidden hover:shadow-soft hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-800">
        <img
          src={pet.image}
          alt={pet.name}
          loading="lazy"
          className="h-full w-full object-cover img-hover"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="badge-brand backdrop-blur bg-white/85 dark:bg-ink-900/85">
            {pet.species}
          </span>
          {pet.adopted && (
            <span className="badge bg-red-100/90 text-red-700 dark:bg-red-950/70 dark:text-red-300">
              Adopted
            </span>
          )}
        </div>

        {showWishlist && user && !pet.adopted && (
          <button
            type="button"
            onClick={handleAddToWishlist}
            aria-label="Add to wishlist"
            className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 dark:bg-ink-900/90 backdrop-blur text-ink-700 dark:text-ink-200 hover:bg-red-50 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
          >
            <Heart className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-ink-900 dark:text-ink-50 leading-tight">
            {pet.name}
          </h3>
          <span className="text-sm font-semibold text-brand-600 whitespace-nowrap">
            ${pet.adoptionFee || 0}
          </span>
        </div>

        <p className="mt-1 text-sm text-ink-500 dark:text-ink-400 line-clamp-1">
          {pet.breed || "Mixed breed"} · {pet.age || "—"} {pet.age ? "yr" : ""}
        </p>

        <div className="mt-4 flex items-center gap-3 text-xs text-ink-500 dark:text-ink-400">
          {pet.location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> {pet.location}
            </span>
          )}
          {pet.gender && (
            <span className="inline-flex items-center gap-1">
              <Tag className="h-3.5 w-3.5" /> {pet.gender}
            </span>
          )}
        </div>

        <Link
          to={`/pets/${pet._id}`}
          className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-ink-900 dark:bg-brand-600 text-white font-medium text-sm px-4 py-2.5 hover:bg-brand-600 dark:hover:bg-brand-500 transition-colors duration-300"
        >
          View Details
        </Link>
      </div>
    </motion.article>
  );
};
