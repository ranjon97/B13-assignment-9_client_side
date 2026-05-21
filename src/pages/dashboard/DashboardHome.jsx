import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { PawPrint, ClipboardList, Heart, ListPlus, ArrowRight } from "lucide-react";
import { api } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { Spinner } from "../../components/shared/LoadingScreen";

const StatCard = ({ icon: Icon, label, value, accent, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.07 }}
    className="card p-6"
  >
    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
      <Icon className="h-5 w-5" />
    </div>
    <p className="mt-4 text-3xl font-display font-bold text-ink-900 dark:text-ink-50">
      {value}
    </p>
    <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{label}</p>
  </motion.div>
);

const DashboardHome = () => {
  const { user } = useAuth();

  const { data: myPetsData, isLoading: petsLoading } = useQuery({
    queryKey: ["dashboard-my-pets"],
    queryFn: async () => (await api.get("/api/pets/mine")).data,
  });

  const { data: myRequests = [], isLoading: reqLoading } = useQuery({
    queryKey: ["dashboard-my-requests"],
    queryFn: async () => (await api.get("/api/requests/mine")).data,
  });

  const { data: wishlist = [], isLoading: wlLoading } = useQuery({
    queryKey: ["dashboard-wishlist"],
    queryFn: async () => (await api.get("/api/wishlist")).data,
  });

  if (petsLoading || reqLoading || wlLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const stats = myPetsData?.stats || { total: 0, available: 0, adopted: 0 };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-50">
          Hi, {user?.name?.split(" ")[0] || "friend"} 👋
        </h1>
        <p className="text-ink-500 dark:text-ink-400 mt-1">
          Here's a snapshot of your activity.
        </p>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={PawPrint}
          label="My listings"
          value={stats.total}
          accent="bg-brand-50 dark:bg-brand-950/60 text-brand-600"
          index={0}
        />
        <StatCard
          icon={Heart}
          label="Available"
          value={stats.available}
          accent="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600"
          index={1}
        />
        <StatCard
          icon={ClipboardList}
          label="My requests"
          value={myRequests.length}
          accent="bg-amber-50 dark:bg-amber-950/60 text-amber-600"
          index={2}
        />
        <StatCard
          icon={Heart}
          label="Wishlist"
          value={wishlist.length}
          accent="bg-rose-50 dark:bg-rose-950/60 text-rose-600"
          index={3}
        />
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="grid gap-4 md:grid-cols-2"
      >
        <Link
          to="/dashboard/add-pet"
          className="card p-6 hover:-translate-y-1 group"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <ListPlus className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900 dark:text-ink-50">
                List a new pet
              </h3>
              <p className="text-sm text-ink-500 mt-1">
                Find a loving home for one more friend.
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>

        <Link
          to="/dashboard/my-listings"
          className="card p-6 hover:-translate-y-1 group"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-600 text-white">
                <PawPrint className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900 dark:text-ink-50">
                Manage my listings
              </h3>
              <p className="text-sm text-ink-500 mt-1">
                Review requests, edit details, or remove a pet.
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-ink-400 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      </motion.div>
    </div>
  );
};

export default DashboardHome;
