import { API_URL } from "../services/api";
import { useEffect, useState } from "react";


import SearchBar from "../components/library/SearchBar";
import FilterChips from "../components/library/FilterChips";
import PlantGrid from "../components/library/PlantGrid";
import LibraryStats from "../components/library/LibraryStats";

export default function PlantLibrary() {
    const [plants, setPlants] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch plants from FastAPI
    useEffect(() => {
        const fetchPlants = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${API_URL}/api/plants/`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch plants");
                }

                const data = await response.json();

                // Your API returns:
                // { count: ..., plants: [...] }

                setPlants(data.plants || []);

            } catch (error) {
                console.error("Failed to load plants:", error);

                setError(
                    "Unable to load plants right now. Please try again."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchPlants();
    }, []);

    // Search + Filter
    const filteredPlants = plants.filter((plant) => {

        const plantName =
            plant.common_name?.toLowerCase() || "";

        const searchTerm =
            search.toLowerCase().trim();

        const matchesSearch =
            plantName.includes(searchTerm);

        let matchesFilter = true;

        switch (filter) {

            case "Indoor":
                matchesFilter =
                    plant.indoor === true;
                break;

            case "Outdoor":
                matchesFilter =
                    plant.indoor === false;
                break;

            case "Easy":
                matchesFilter =
                    plant.care_level?.toLowerCase() === "easy";
                break;

            case "Moderate":
                matchesFilter =
                    plant.care_level?.toLowerCase() === "moderate";
                break;

            case "Difficult":
                matchesFilter =
                    plant.care_level?.toLowerCase() === "difficult";
                break;

            case "Flowering":
                matchesFilter =
                    plant.flowers === true;
                break;

            case "All":
            default:
                matchesFilter = true;
                break;
        }

        return matchesSearch && matchesFilter;
    });

    return (
        <main className="min-h-screen bg-[#F7FAF7] pt-32 pb-20">

            <div className="mx-auto max-w-7xl px-6">

                {/* Header */}

                <div className="mb-12">

                    <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-[#2E7D32]">
                        🌿 Plant Collection
                    </span>

                    <h1 className="mt-6 text-5xl font-bold text-[#111827]">
                        Discover Plants
                    </h1>

                    <p className="mt-4 max-w-2xl text-lg leading-8 text-gray-600">
                        Browse our curated plant collection, explore care
                        requirements, and find the perfect plant for your space.
                    </p>

                </div>


                {/* Statistics */}

                <LibraryStats />


                {/* Search */}

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                />


                {/* Filters */}

                <FilterChips
                    filter={filter}
                    setFilter={setFilter}
                />


                {/* Loading */}

                {loading && (

                    <div className="py-20 text-center">

                        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-[#2E7D32]" />

                        <p className="mt-5 text-gray-500">
                            Loading plants...
                        </p>

                    </div>

                )}


                {/* Error */}

                {!loading && error && (

                    <div className="mt-12 rounded-3xl border border-red-100 bg-white p-12 text-center">

                        <div className="text-5xl">
                            🌱
                        </div>

                        <h3 className="mt-4 text-2xl font-bold text-gray-900">
                            Something went wrong
                        </h3>

                        <p className="mt-3 text-gray-500">
                            {error}
                        </p>

                    </div>

                )}


                {/* Plant Grid */}

                {!loading && !error && (

                    <PlantGrid
                        plants={filteredPlants}
                    />

                )}

            </div>

        </main>
    );
}