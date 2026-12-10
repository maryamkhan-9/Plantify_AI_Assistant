import { API_URL } from "../services/api";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";


import {
    ArrowLeft,
    Sun,
    Droplets,
    Leaf,
    Sparkles,
    AlertTriangle,
} from "lucide-react";

export default function PlantDetails() {

    const { id } = useParams();

    const [plant, setPlant] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {

        const fetchPlant = async () => {

            try {

                setLoading(true);

                setError("");

                const response = await fetch(
                    `${API_URL}/api/plants/${id}`
                );

                if (!response.ok) {
                    throw new Error("Plant not found");
                }

                const data = await response.json();

                setPlant(data);

            } catch (error) {

                console.error(
                    "Failed to load plant:",
                    error
                );

                setError(
                    "We couldn't find this plant."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchPlant();

    }, [id]);


    // Loading

    if (loading) {

        return (

            <main className="min-h-screen bg-[#F7FAF7] pt-32">

                <div className="flex items-center justify-center py-32">

                    <div className="text-center">

                        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-[#2E7D32]" />

                        <p className="mt-5 text-gray-500">
                            Loading plant details...
                        </p>

                    </div>

                </div>

            </main>

        );

    }


    // Error / Not Found

    if (error || !plant) {

        return (

            <main className="min-h-screen bg-[#F7FAF7] px-6 pt-32">

                <div className="mx-auto max-w-4xl text-center">

                    <div className="text-6xl">
                        🌱
                    </div>

                    <h1 className="mt-6 text-4xl font-bold">
                        Plant Not Found
                    </h1>

                    <p className="mt-4 text-gray-600">
                        {error}
                    </p>

                    <Link
                        to="/plants"
                        className="mt-8 inline-flex items-center gap-2 font-semibold text-[#2E7D32]"
                    >
                        <ArrowLeft size={18} />
                        Back to Plant Library
                    </Link>

                </div>

            </main>

        );

    }


    return (

        <main className="min-h-screen bg-[#F7FAF7] pt-32 pb-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Back */}

                <Link
                    to="/plants"
                    className="inline-flex items-center gap-2 text-gray-600 transition hover:text-[#2E7D32]"
                >
                    <ArrowLeft size={18} />
                    Back to Plant Library
                </Link>


                {/* Main */}

                <div className="mt-10 grid items-start gap-16 lg:grid-cols-2">


                    {/* Plant Visual */}

                    <div className="flex min-h-[500px] items-center justify-center rounded-3xl border border-gray-100 bg-white p-12 shadow-sm">

                        <div className="text-center">

                            <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-green-50">

                                <Leaf
                                    size={90}
                                    className="text-[#2E7D32]"
                                />

                            </div>

                            <p className="mt-6 text-sm text-gray-400">
                                Plant image coming soon
                            </p>

                        </div>

                    </div>


                    {/* Information */}

                    <div>

                        <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-[#2E7D32]">
                            🌿 Plant Details
                        </span>


                        {/* Common Name */}

                        <h1 className="mt-6 text-5xl font-bold text-[#111827]">
                            {plant.common_name}
                        </h1>


                        {/* Scientific Name */}

                        {plant.scientific_name?.length > 0 && (

                            <p className="mt-3 text-lg italic text-gray-500">

                                {plant.scientific_name.join(", ")}

                            </p>

                        )}


                        {/* Description */}

                        <p className="mt-6 text-lg leading-8 text-gray-600">

                            {plant.description ||
                                "Learn more about this plant and its care requirements."}

                        </p>


                        {/* Care Difficulty */}

                        <div className="mt-8">

                            <span className="text-sm text-gray-500">
                                Care Difficulty
                            </span>

                            <div className="mt-2">

                                <span className="inline-flex rounded-full bg-green-100 px-4 py-2 font-medium text-[#2E7D32]">

                                    {plant.care_level ||
                                        "Not specified"}

                                </span>

                            </div>

                        </div>


                        {/* Care Information */}

                        <div className="mt-10 grid grid-cols-2 gap-4">


                            {/* Sunlight */}

                            <div className="rounded-2xl border border-gray-100 bg-white p-5">

                                <Sun className="text-[#2E7D32]" />

                                <p className="mt-3 text-sm text-gray-500">
                                    Sunlight
                                </p>

                                <p className="mt-1 font-semibold capitalize">

                                    {plant.sunlight?.join(", ") ||
                                        "Not specified"}

                                </p>

                            </div>


                            {/* Watering */}

                            <div className="rounded-2xl border border-gray-100 bg-white p-5">

                                <Droplets className="text-[#2E7D32]" />

                                <p className="mt-3 text-sm text-gray-500">
                                    Watering
                                </p>

                                <p className="mt-1 font-semibold">
                                    {plant.watering ||
                                        "Not specified"}
                                </p>

                            </div>


                            {/* Environment */}

                            <div className="rounded-2xl border border-gray-100 bg-white p-5">

                                <Leaf className="text-[#2E7D32]" />

                                <p className="mt-3 text-sm text-gray-500">
                                    Environment
                                </p>

                                <p className="mt-1 font-semibold">

                                    {plant.indoor
                                        ? "Indoor"
                                        : "Outdoor"}

                                </p>

                            </div>


                            {/* Family */}

                            <div className="rounded-2xl border border-gray-100 bg-white p-5">

                                <Leaf className="text-[#2E7D32]" />

                                <p className="mt-3 text-sm text-gray-500">
                                    Family
                                </p>

                                <p className="mt-1 font-semibold">
                                    {plant.family ||
                                        "Not specified"}
                                </p>

                            </div>

                        </div>


                        {/* Pet Warning */}

                        {plant.poisonous_to_pets && (

                            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-yellow-100 bg-yellow-50 p-5">

                                <AlertTriangle
                                    className="mt-1 text-yellow-600"
                                    size={22}
                                />

                                <div>

                                    <p className="font-semibold text-gray-900">
                                        Pet Safety
                                    </p>

                                    <p className="mt-1 text-sm text-gray-600">
                                        This plant may be poisonous to pets if consumed.
                                    </p>

                                </div>

                            </div>

                        )}


                        {/* AI CTA */}

                        <Link
                            to={`/assistant?plant=${plant.id}`}
                            className="mt-10 inline-flex items-center gap-3 rounded-xl bg-[#2E7D32] px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-[#256B2A]"
                        >
                            <Sparkles size={20} />
                            Ask Plantify AI About This Plant
                        </Link>

                    </div>

                </div>

            </div>

        </main>

    );

}