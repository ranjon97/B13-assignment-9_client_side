import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Heart,
  ShieldCheck,
  Activity,
  ArrowLeft,
  PawPrint,
  User,
} from "lucide-react";
import toast from "react-hot-toast";

import { api } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { Modal } from "../components/ui/Modal";
import { Spinner } from "../components/shared/LoadingScreen";
import { EmptyState } from "../components/ui/EmptyState";

const PetDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: pet, isLoading, isError } = useQuery({
    queryKey: ["pet", id],
    queryFn: async () => (await api.get(`/api/pets/${id}`)).data,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-32">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError || !pet) {
    return (
      <div className="container-page py-20">
        <EmptyState
          title="Pet not found"
          description="The pet you're looking for may have been adopted or removed."
          action={
            <Link to="/pets" className="btn-primary">
              Browse all pets
            </Link>
          }
        />
      </div>
    );
  }

  const isOwner = user?.email === pet.ownerEmail;
  const canAdopt = user && !isOwner && !pet.adopted;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pickupDate) {
      toast.error("Please choose a pickup date");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/api/requests", {
        petId: pet._id,
        pickupDate,
        message,
      });
      toast.success("Request sent! The owner will respond soon.");
      setOpen(false);
      navigate("/dashboard/my-requests");
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not submit request";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-page py-10">
      {/* Back link */}
      <Link
        to="/pets"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 dark:text-ink-400 hover:text-brand-600 mb-6 group"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        Back to all pets
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        {/* Image + info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative overflow-hidden rounded-3xl bg-ink-100 dark:bg-ink-800 aspect-[4/3]">
            <img
              src={pet.image}
              alt={pet.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="badge-brand backdrop-blur bg-white/90 dark:bg-ink-900/90">
                {pet.species}
              </span>
              {pet.adopted && (
                <span className="badge bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                  Already adopted
                </span>
              )}
            </div>
          </div>

          <div className="mt-8">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink-900 dark:text-ink-50">
              Meet {pet.name}
            </h1>
            <p className="mt-2 text-ink-600 dark:text-ink-400">
              {pet.breed || "Mixed breed"} · {pet.age || "—"} years old · {pet.gender || "—"}
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="card p-4">
                <Activity className="h-5 w-5 text-brand-600 mb-2" />
                <p className="text-xs uppercase tracking-wider text-ink-500">Health</p>
                <p className="text-sm font-semibold text-ink-900 dark:text-ink-100 mt-0.5">
                  {pet.healthStatus || "Healthy"}
                </p>
              </div>
              <div className="card p-4">
                <ShieldCheck className="h-5 w-5 text-brand-600 mb-2" />
                <p className="text-xs uppercase tracking-wider text-ink-500">Vaccine</p>
                <p className="text-sm font-semibold text-ink-900 dark:text-ink-100 mt-0.5">
                  {pet.vaccinationStatus || "Up to date"}
                </p>
              </div>
              <div className="card p-4">
                <MapPin className="h-5 w-5 text-brand-600 mb-2" />
                <p className="text-xs uppercase tracking-wider text-ink-500">Location</p>
                <p className="text-sm font-semibold text-ink-900 dark:text-ink-100 mt-0.5">
                  {pet.location || "Not specified"}
                </p>
              </div>
              <div className="card p-4">
                <Heart className="h-5 w-5 text-brand-600 mb-2" />
                <p className="text-xs uppercase tracking-wider text-ink-500">Fee</p>
                <p className="text-sm font-semibold text-ink-900 dark:text-ink-100 mt-0.5">
                  ${pet.adoptionFee || 0}
                </p>
              </div>
            </div>

            {pet.description && (
              <div className="mt-8">
                <h2 className="font-display text-xl font-bold text-ink-900 dark:text-ink-50">
                  About {pet.name}
                </h2>
                <p className="mt-3 text-ink-600 dark:text-ink-300 leading-relaxed whitespace-pre-line">
                  {pet.description}
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Adoption side panel */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:sticky lg:top-24 self-start"
        >
          <div className="card p-6">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 dark:bg-brand-950/50 text-brand-600">
                <PawPrint className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-ink-500">
                  Ready to adopt?
                </p>
                <p className="font-display text-lg font-bold text-ink-900 dark:text-ink-50">
                  Bring {pet.name} home
                </p>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-ink-100 dark:border-ink-800 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-ink-600 dark:text-ink-300">
                <User className="h-4 w-4 text-ink-400" />
                <span>Listed by</span>
                <span className="font-medium text-ink-900 dark:text-ink-100 truncate">
                  {pet.ownerName || pet.ownerEmail}
                </span>
              </div>
              <div className="flex items-center gap-2 text-ink-600 dark:text-ink-300">
                <Calendar className="h-4 w-4 text-ink-400" />
                <span>Listed on</span>
                <span className="font-medium text-ink-900 dark:text-ink-100">
                  {pet.createdAt ? new Date(pet.createdAt).toLocaleDateString() : "—"}
                </span>
              </div>
            </div>

            <div className="mt-6">
              {pet.adopted ? (
                <div className="rounded-xl bg-red-50 dark:bg-red-950/40 p-4 text-center">
                  <p className="text-sm text-red-700 dark:text-red-300 font-medium">
                    {pet.name} has found a new home 🎉
                  </p>
                </div>
              ) : isOwner ? (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 p-4 text-center">
                  <p className="text-sm text-amber-800 dark:text-amber-300 font-medium">
                    This is your listing — you can't adopt your own pet
                  </p>
                  <Link
                    to="/dashboard/my-listings"
                    className="btn-secondary mt-3 w-full"
                  >
                    Manage listing
                  </Link>
                </div>
              ) : canAdopt ? (
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="btn-primary w-full !py-3 text-base"
                >
                  <Heart className="h-4 w-4" /> Adopt {pet.name}
                </button>
              ) : null}
            </div>
          </div>

          <div className="card p-5 mt-5 bg-brand-50 dark:bg-brand-950/30 border-brand-200 dark:border-brand-900/60">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-300">
              💡 Adoption tip
            </p>
            <p className="mt-2 text-sm text-ink-700 dark:text-ink-300 leading-relaxed">
              Bring a familiar blanket and a quiet carrier to pickup. A calm
              arrival sets the tone for the first week at home.
            </p>
          </div>
        </motion.aside>
      </div>

      {/* Adoption modal */}
      <Modal open={open} onClose={() => setOpen(false)} title={`Adopt ${pet.name}`}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Pet name</label>
            <input value={pet.name} readOnly className="input-field mt-1.5 bg-ink-50 dark:bg-ink-800/50" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Your name</label>
              <input value={user?.name || ""} readOnly className="input-field mt-1.5 bg-ink-50 dark:bg-ink-800/50" />
            </div>
            <div>
              <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Your email</label>
              <input value={user?.email || ""} readOnly className="input-field mt-1.5 bg-ink-50 dark:bg-ink-800/50" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
              Preferred pickup date *
            </label>
            <input
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="input-field mt-1.5"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
              Message to the owner
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell them about your home, family, and why you'd love to adopt..."
              className="input-field mt-1.5 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex-1"
            >
              {submitting ? <Spinner size="sm" /> : "Send Request"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PetDetails;
