import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  PawPrint,
  CheckCircle2,
  XCircle,
  Trash2,
  Pencil,
  Eye,
  Users,
  Mail,
  Calendar,
  ListPlus,
} from "lucide-react";
import toast from "react-hot-toast";

import { api } from "../../utils/api";
import { Modal } from "../../components/ui/Modal";
import { Spinner } from "../../components/shared/LoadingScreen";
import { EmptyState } from "../../components/ui/EmptyState";

const StatPill = ({ icon: Icon, label, value, accent, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.07 }}
    className="card p-5 flex items-center gap-4"
  >
    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${accent}`}>
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="text-2xl font-display font-bold text-ink-900 dark:text-ink-50">
        {value}
      </p>
      <p className="text-xs text-ink-500 uppercase tracking-wider">{label}</p>
    </div>
  </motion.div>
);

const MyListings = () => {
  const qc = useQueryClient();
  const [requestsPet, setRequestsPet] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["my-listings"],
    queryFn: async () => (await api.get("/api/pets/mine")).data,
  });

  const pets = data?.pets || [];
  const stats = data?.stats || { total: 0, available: 0, adopted: 0 };

  const { data: requests = [], isLoading: reqLoading } = useQuery({
    queryKey: ["pet-requests", requestsPet?._id],
    queryFn: async () =>
      (await api.get(`/api/requests/pet/${requestsPet._id}`)).data,
    enabled: !!requestsPet,
  });

  const handleStatusChange = async (reqId, status) => {
    try {
      await api.patch(`/api/requests/${reqId}/status`, { status });
      toast.success(`Request ${status}`);
      qc.invalidateQueries({ queryKey: ["pet-requests", requestsPet?._id] });
      qc.invalidateQueries({ queryKey: ["my-listings"] });
    } catch (err) {
      const msg = err?.response?.data?.message || "Action failed";
      toast.error(msg);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await api.delete(`/api/pets/${deleteId}`);
      toast.success("Pet removed");
      setDeleteId(null);
      qc.invalidateQueries({ queryKey: ["my-listings"] });
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not delete";
      toast.error(msg);
    } finally {
      setDeleting(false);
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
        className="flex flex-wrap items-end justify-between gap-3"
      >
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-50">
            My Listings
          </h1>
          <p className="text-ink-500 dark:text-ink-400 mt-1">
            Manage the pets you've listed for adoption.
          </p>
        </div>
        <Link to="/dashboard/add-pet" className="btn-primary">
          <ListPlus className="h-4 w-4" /> Add Pet
        </Link>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatPill
          icon={PawPrint}
          label="Total"
          value={stats.total}
          accent="bg-brand-50 dark:bg-brand-950/60 text-brand-600"
          index={0}
        />
        <StatPill
          icon={CheckCircle2}
          label="Available"
          value={stats.available}
          accent="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600"
          index={1}
        />
        <StatPill
          icon={Users}
          label="Adopted"
          value={stats.adopted}
          accent="bg-amber-50 dark:bg-amber-950/60 text-amber-600"
          index={2}
        />
      </div>

      {pets.length === 0 ? (
        <EmptyState
          icon={PawPrint}
          title="You haven't listed any pets yet"
          description="Add your first pet to find them a loving home."
          action={
            <Link to="/dashboard/add-pet" className="btn-primary">
              List a pet
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((pet, idx) => (
            <motion.article
              key={pet._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="card overflow-hidden hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-800">
                <img src={pet.image} alt={pet.name} className="h-full w-full object-cover" />
                <span className="absolute top-3 left-3 badge-brand backdrop-blur bg-white/90 dark:bg-ink-900/90">
                  {pet.species}
                </span>
                {pet.adopted && (
                  <span className="absolute top-3 right-3 badge bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                    Adopted
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink-900 dark:text-ink-50">
                    {pet.name}
                  </h3>
                  <span className="text-sm font-semibold text-brand-600">${pet.adoptionFee || 0}</span>
                </div>
                <p className="text-sm text-ink-500 dark:text-ink-400 mt-0.5">
                  {pet.breed || "Mixed breed"} · {pet.location || "—"}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRequestsPet(pet)}
                    className="btn-secondary col-span-2 !py-2"
                  >
                    <Users className="h-4 w-4" /> Requests
                  </button>
                  <Link
                    to={`/pets/${pet._id}`}
                    className="btn-ghost border border-ink-200 dark:border-ink-700 !py-2"
                  >
                    <Eye className="h-4 w-4" /> View
                  </Link>
                  <Link
                    to={`/dashboard/edit-pet/${pet._id}`}
                    className="btn-ghost border border-ink-200 dark:border-ink-700 !py-2"
                  >
                    <Pencil className="h-4 w-4" /> Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteId(pet._id)}
                    className="btn-ghost col-span-2 border border-red-200 dark:border-red-900 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 !py-2"
                  >
                    <Trash2 className="h-4 w-4" /> Delete
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Requests Modal */}
      <Modal
        open={!!requestsPet}
        onClose={() => setRequestsPet(null)}
        title={requestsPet ? `Requests for ${requestsPet.name}` : ""}
        size="lg"
      >
        {reqLoading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : requests.length === 0 ? (
          <EmptyState
            title="No requests yet"
            description="You'll see adoption requests here when people apply."
          />
        ) : (
          <div className="space-y-3">
            {requests.map((r) => {
              const isPending = r.status === "pending";
              return (
                <div
                  key={r._id}
                  className="rounded-2xl border border-ink-100 dark:border-ink-800 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-ink-900 dark:text-ink-50">
                        {r.requesterName || "Anonymous"}
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-ink-500 mt-0.5 truncate">
                        <Mail className="h-3 w-3" /> {r.requesterEmail}
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-ink-500 mt-1">
                        <Calendar className="h-3 w-3" /> Pickup:{" "}
                        {new Date(r.pickupDate).toLocaleDateString()}
                      </p>
                      {r.message && (
                        <p className="mt-2 text-sm text-ink-700 dark:text-ink-300 italic">
                          "{r.message}"
                        </p>
                      )}
                    </div>
                    <div className="shrink-0">
                      <span
                        className={
                          r.status === "approved"
                            ? "badge-success"
                            : r.status === "rejected"
                            ? "badge-danger"
                            : "badge-warning"
                        }
                      >
                        {r.status}
                      </span>
                    </div>
                  </div>

                  {isPending && (
                    <div className="mt-3 pt-3 border-t border-ink-100 dark:border-ink-800 flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleStatusChange(r._id, "approved")}
                        className="btn-primary flex-1 !py-2"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(r._id, "rejected")}
                        className="btn-ghost flex-1 border border-red-200 dark:border-red-900 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 !py-2"
                      >
                        <XCircle className="h-4 w-4" /> Reject
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        open={!!deleteId}
        onClose={() => !deleting && setDeleteId(null)}
        title="Delete this pet?"
        size="sm"
      >
        <p className="text-sm text-ink-600 dark:text-ink-400">
          This will permanently remove the listing and any associated adoption
          requests. This action cannot be undone.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => setDeleteId(null)}
            disabled={deleting}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="btn-danger flex-1"
          >
            {deleting ? <Spinner size="sm" /> : "Delete"}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default MyListings;
