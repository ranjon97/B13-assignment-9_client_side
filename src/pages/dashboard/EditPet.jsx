import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { api } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import { PetForm } from "../../components/dashboard/PetForm";
import { Spinner } from "../../components/shared/LoadingScreen";

const EditPet = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: pet, isLoading } = useQuery({
    queryKey: ["edit-pet", id],
    queryFn: async () => (await api.get(`/api/pets/${id}`)).data,
  });

  const handleSubmit = async (data) => {
    try {
      await api.put(`/api/pets/${id}`, data);
      toast.success("Pet updated successfully!");
      navigate("/dashboard/my-listings");
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not update pet";
      toast.error(msg);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!pet) {
    return <p className="text-center py-12 text-ink-500">Pet not found.</p>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl"
    >
      <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink-900 dark:text-ink-50">
        Edit {pet.name}
      </h1>
      <p className="text-ink-500 dark:text-ink-400 mt-1">
        Update this pet's details. Changes go live immediately.
      </p>

      <div className="card p-6 sm:p-8 mt-8">
        <PetForm
          defaultValues={pet}
          user={user}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
        />
      </div>
    </motion.div>
  );
};

export default EditPet;
