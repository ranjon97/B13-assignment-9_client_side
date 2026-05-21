import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Search, Filter, ArrowUpDown, X } from "lucide-react";
import { api } from "../utils/api";
import { PetCard } from "../components/pets/PetCard";
import { Spinner } from "../components/shared/LoadingScreen";
import { EmptyState } from "../components/ui/EmptyState";

const SPECIES_OPTIONS = ["Dog", "Cat", "Bird", "Rabbit", "Fish", "Hamster"];

const AllPets = () => {
  const [search, setSearch] = useState("");
  const [species, setSpecies] = useState([]);
  const [sort, setSort] = useState("desc");

  // Build query string from filters
  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (species.length) params.set("species", species.join(","));
    params.set("sort", sort);
    params.set("limit", "60");
    return params.toString();
  }, [search, species, sort]);

  const { data, isLoading } = useQuery({
    queryKey: ["pets", queryString],
    queryFn: async () => {
      const { data } = await api.get(`/api/pets?${queryString}`);
      return data;
    },
  });

  const pets = data?.pets || [];
  const total = data?.total || 0;

  const toggleSpecies = (s) => {
    setSpecies((arr) =>
      arr.includes(s) ? arr.filter((x) => x !== s) : [...arr, s]
    );
  };

  const clearAll = () => {
    setSearch("");
    setSpecies([]);
    setSort("desc");
  };

  const hasFilters = search || species.length > 0 || sort !== "desc";

  return (
    <div className="bg-white dark:bg-ink-950">
      {/* Page header */}
      <div className="bg-ink-50 dark:bg-ink-900/40 border-b border-ink-100 dark:border-ink-800">
        <div className="container-page py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="badge-brand">Browse</span>
            <h1 className="section-title mt-3">All available pets</h1>
            <p className="section-subtitle">
              Filter by species, search by name, and sort by newest — your next
              best friend is here somewhere.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-page py-10">
        {/* Filter bar */}
        <div className="card p-5 mb-8">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto] lg:items-center">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by pet name..."
                className="input-field pl-11"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-ink-100 dark:hover:bg-ink-800"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4 text-ink-400" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative">
              <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400 pointer-events-none" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-field pl-11 appearance-none pr-10 cursor-pointer"
              >
                <option value="desc">Newest first</option>
                <option value="asc">Oldest first</option>
              </select>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="btn-ghost whitespace-nowrap"
              >
                <X className="h-4 w-4" /> Clear all
              </button>
            )}
          </div>

          {/* Species chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-ink-500">
              <Filter className="h-3.5 w-3.5" /> Species:
            </span>
            {SPECIES_OPTIONS.map((s) => {
              const active = species.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSpecies(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? "bg-brand-600 text-white border-brand-600"
                      : "bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-300 border-ink-200 dark:border-ink-700 hover:border-brand-400 dark:hover:border-brand-600"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : pets.length === 0 ? (
          <EmptyState
            title="No pets match your filters"
            description="Try clearing some filters or searching for a different name."
            action={
              <button onClick={clearAll} className="btn-primary">
                Clear filters
              </button>
            }
          />
        ) : (
          <>
            <p className="text-sm text-ink-500 mb-5">
              Showing <span className="font-semibold text-ink-700 dark:text-ink-200">{pets.length}</span> of {total} pets
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pets.map((pet, idx) => (
                <PetCard key={pet._id} pet={pet} index={idx} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AllPets;
