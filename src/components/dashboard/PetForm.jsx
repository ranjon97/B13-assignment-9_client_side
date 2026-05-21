import { useState } from "react";
import { useForm } from "react-hook-form";
import { Upload, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
import { uploadImage } from "../../utils/uploadImage";
import { Spinner } from "../shared/LoadingScreen";

const SPECIES = ["Dog", "Cat", "Bird", "Rabbit", "Fish", "Hamster", "Other"];
const HEALTH = ["Healthy", "Needs Care", "Special Needs"];
const VACCINE = ["Up to date", "Partially Vaccinated", "Not Vaccinated"];
const GENDER = ["Male", "Female", "Unknown"];

export const PetForm = ({ defaultValues = {}, user, onSubmit, submitLabel = "Save" }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({ defaultValues });

  const [uploading, setUploading] = useState(false);
  const imageUrl = watch("image");

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setValue("image", url, { shouldValidate: true });
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Image */}
      <div>
        <label className="text-sm font-medium text-ink-700 dark:text-ink-300">
          Pet photo *
        </label>
        <div className="mt-2 flex flex-col sm:flex-row gap-4 items-start">
          <div className="relative h-40 w-40 shrink-0 rounded-2xl border-2 border-dashed border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-900 overflow-hidden flex items-center justify-center">
            {imageUrl ? (
              <img src={imageUrl} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <ImageIcon className="h-10 w-10 text-ink-300 dark:text-ink-600" />
            )}
            {uploading && (
              <div className="absolute inset-0 bg-white/80 dark:bg-ink-900/80 flex items-center justify-center">
                <Spinner />
              </div>
            )}
          </div>
          <div className="flex-1 space-y-2 w-full">
            <input
              type="url"
              placeholder="Paste image URL (or upload below)"
              className="input-field"
              {...register("image", { required: "Image is required" })}
            />
            <label className="btn-secondary w-full cursor-pointer">
              <Upload className="h-4 w-4" /> Upload from device
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
            <p className="text-xs text-ink-500">
              Or use any direct image URL (imgbb, postimage, etc.)
            </p>
          </div>
        </div>
        {errors.image && (
          <p className="mt-1 text-xs text-red-500">{errors.image.message}</p>
        )}
      </div>

      {/* Two-column grid for the rest */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Pet name *</label>
          <input
            placeholder="e.g. Mochi"
            className="input-field mt-1.5"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Species *</label>
          <select
            className="input-field mt-1.5"
            {...register("species", { required: "Species is required" })}
          >
            <option value="">Select species</option>
            {SPECIES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.species && <p className="mt-1 text-xs text-red-500">{errors.species.message}</p>}
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Breed</label>
          <input
            placeholder="e.g. Labrador mix"
            className="input-field mt-1.5"
            {...register("breed")}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Age (years)</label>
          <input
            type="number"
            step="0.1"
            min="0"
            placeholder="e.g. 2"
            className="input-field mt-1.5"
            {...register("age")}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Gender</label>
          <select className="input-field mt-1.5" {...register("gender")}>
            <option value="">Select gender</option>
            {GENDER.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Location</label>
          <input
            placeholder="City, region"
            className="input-field mt-1.5"
            {...register("location")}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Health status</label>
          <select className="input-field mt-1.5" {...register("healthStatus")}>
            {HEALTH.map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Vaccination</label>
          <select className="input-field mt-1.5" {...register("vaccinationStatus")}>
            {VACCINE.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Adoption fee ($)</label>
          <input
            type="number"
            min="0"
            step="1"
            placeholder="0 for free adoption"
            className="input-field mt-1.5"
            {...register("adoptionFee")}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Owner email</label>
          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="input-field mt-1.5 bg-ink-50 dark:bg-ink-800/50"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-ink-700 dark:text-ink-300">Description</label>
        <textarea
          rows={5}
          placeholder="Tell potential adopters about this pet's personality, history, and quirks..."
          className="input-field mt-1.5 resize-none"
          {...register("description")}
        />
      </div>

      <input type="hidden" {...register("ownerName")} value={user?.name || ""} />

      <button type="submit" className="btn-primary w-full !py-3 text-base">
        {submitLabel}
      </button>
    </form>
  );
};
