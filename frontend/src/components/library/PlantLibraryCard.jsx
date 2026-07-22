import { Link } from "react-router-dom";
import {
    Sun,
    Droplets,
    ArrowRight,
    Leaf,
} from "lucide-react";

export default function PlantLibraryCard({ plant }) {

    const sunlight =
        plant.sunlight?.length > 0
            ? plant.sunlight
                .map((item) =>
                    item.replace("_", " ")
                )
                .join(", ")
            : "Not specified";

    return (
        <div className="group rounded-3xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

            {/* Plant Icon / Placeholder */}

            <div className="flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50">

                <Leaf
                    size={70}
                    strokeWidth={1.2}
                    className="text-[#2E7D32] group-hover:scale-110 transition-transform duration-300"
                />

            </div>


            {/* Plant Name */}

            <h3 className="mt-6 text-2xl font-bold text-gray-900">
                {plant.common_name}
            </h3>


            {/* Scientific Name */}

            {plant.scientific_name?.length > 0 && (

                <p className="mt-1 text-sm italic text-gray-500">
                    {plant.scientific_name[0]}
                </p>

            )}


            {/* Care Level */}

            <span className="mt-4 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-[#2E7D32]">
                {plant.care_level || "Unknown Care"}
            </span>


            {/* Plant Information */}

            <div className="mt-6 space-y-3">

                <div className="flex items-center gap-3 text-gray-600">

                    <Sun
                        size={18}
                        className="text-[#2E7D32]"
                    />

                    <span className="capitalize">
                        {sunlight}
                    </span>

                </div>


                <div className="flex items-center gap-3 text-gray-600">

                    <Droplets
                        size={18}
                        className="text-[#2E7D32]"
                    />

                    <span>
                        Watering: {plant.watering || "Not specified"}
                    </span>

                </div>

            </div>


            {/* View Details */}

            <Link
                to={`/plants/${plant.id}`}
                className="mt-8 inline-flex items-center gap-2 font-semibold text-[#2E7D32] hover:gap-3 transition-all"
            >

                View Details

                <ArrowRight size={18} />

            </Link>

        </div>
    );
}