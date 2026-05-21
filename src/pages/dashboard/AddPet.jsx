import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { api } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { PetForm } from "../../components/dashboard/PetForm";

const AddPet = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await api.post("/api/pets", { ...data, ownerName: user?.name });
      toast.success("Pet listed successfully!");
      navigate("/dashboard/my-listings");
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not add pet";
      toast.error(msg);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl"
    >
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-50">
        Add a new pet
      </h1>
      <p className="text-ink-500 dark:text-ink-400 mt-1">
        Fill in the details below to list a pet for adoption.
      </p>

      <div className="card p-6 sm:p-8 mt-8">
        <PetForm user={user} onSubmit={handleSubmit} submitLabel="Add Pet" />
      </div>
    </motion.div>
  );
};

export default AddPet;
