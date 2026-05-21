import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, Eye, Trash2, ClipboardList } from "lucide-react";
import toast from "react-hot-toast";

import { api } from "../../utils/api";
import { Modal } from "../../components/ui/Modal";
import { Spinner } from "../../components/shared/LoadingScreen";
import { EmptyState } from "../../components/ui/EmptyState";

const statusBadge = (status) => {
  if (status === "approved") return "badge-success";
  if (status === "rejected") return "badge-danger";
  return "badge-warning";
};

const MyRequests = () => {
  const qc = useQueryClient();
  const [cancelId, setCancelId] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["my-requests"],
    queryFn: async () => (await api.get("/api/requests/mine")).data,
  });

  const handleCancel = async () => {
    if (!cancelId) return;
    setCancelling(true);
    try {
      await api.delete(`/api/requests/${cancelId}`);
      toast.success("Request cancelled");
      setCancelId(null);
      qc.invalidateQueries({ queryKey: ["my-requests"] });
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not cancel";
      toast.error(msg);
    } finally {
      setCancelling(false);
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
          My Adoption Requests
        </h1>
        <p className="text-ink-500 dark:text-ink-400 mt-1">
          Track the status of every adoption you've requested.
        </p>
      </motion.div>

      {requests.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="You haven't sent any requests yet"
          description="Browse pets and send a request to start your adoption journey."
          action={
            <Link to="/pets" className="btn-primary">
              Browse pets
            </Link>
          }
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="card overflow-hidden hidden md:block">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-ink-50 dark:bg-ink-900/40 border-b border-ink-100 dark:border-ink-800">
                  <tr>
                    {["Pet", "Request date", "Pickup date", "Status", "Actions"].map((h) => (
                      <th
                        key={h}
                        className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink-500"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
                  {requests.map((r, idx) => (
                    <motion.tr
                      key={r._id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={r.petImage}
                            alt={r.petName}
                            className="h-12 w-12 rounded-xl object-cover"
                          />
                          <p className="font-medium text-ink-900 dark:text-ink-100">
                            {r.petName}
                          </p>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-ink-600 dark:text-ink-400">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-4 text-sm text-ink-600 dark:text-ink-400">
                        {new Date(r.pickupDate).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-4">
                        <span className={statusBadge(r.status)}>{r.status}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <Link
                            to={`/pets/${r.petId}`}
                            className="btn-ghost border border-ink-200 dark:border-ink-700 !py-1.5 !px-3 text-xs"
                          >
                            <Eye className="h-3.5 w-3.5" /> View
                          </Link>
                          {r.status === "pending" && (
                            <button
                              type="button"
                              onClick={() => setCancelId(r._id)}
                              className="btn-ghost border border-red-200 dark:border-red-900 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 !py-1.5 !px-3 text-xs"
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile cards */}
          <div className="grid gap-4 md:hidden">
            {requests.map((r, idx) => (
              <motion.div
                key={r._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="card p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={r.petImage}
                    alt={r.petName}
                    className="h-14 w-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-bold text-ink-900 dark:text-ink-50">
                      {r.petName}
                    </p>
                    <span className={`${statusBadge(r.status)} mt-1 inline-flex`}>
                      {r.status}
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-ink-100 dark:border-ink-800 text-xs text-ink-500 space-y-1">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" /> Requested:{" "}
                    {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" /> Pickup:{" "}
                    {new Date(r.pickupDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="mt-3 flex gap-2">
                  <Link
                    to={`/pets/${r.petId}`}
                    className="btn-secondary flex-1 !py-2"
                  >
                    <Eye className="h-4 w-4" /> View
                  </Link>
                  {r.status === "pending" && (
                    <button
                      type="button"
                      onClick={() => setCancelId(r._id)}
                      className="btn-danger flex-1 !py-2"
                    >
                      <Trash2 className="h-4 w-4" /> Cancel
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      <Modal
        open={!!cancelId}
        onClose={() => !cancelling && setCancelId(null)}
        title="Cancel this request?"
        size="sm"
      >
        <p className="text-sm text-ink-600 dark:text-ink-400">
          This will permanently remove your adoption request. You can always
          submit a new one later.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => setCancelId(null)}
            disabled={cancelling}
            className="btn-secondary flex-1"
          >
            Keep request
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={cancelling}
            className="btn-danger flex-1"
          >
            {cancelling ? <Spinner size="sm" /> : "Yes, cancel"}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default MyRequests;
