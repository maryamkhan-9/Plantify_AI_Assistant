import { ArrowRight, Droplets, Sun, Leaf } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function PlantCard({ plant }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            transition={{ duration: 0.25 }}
            className="group overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-2xl"
        >
            {/* Plant Image */}

            <div className="flex justify-center">
                <img
                    src={plant.image}
                    alt={plant.name}
                    className="h-56 object-contain transition-transform duration-500 group-hover:scale-110"
                />
            </div>


            {/* Plant Information */}

            <div className="mt-6">

                <div className="flex items-center justify-between">

                    <h3 className="text-2xl font-bold">
                        {plant.name}
                    </h3>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-[#2E7D32]">
                        {plant.difficulty}
                    </span>

                </div>


                {/* Plant Details */}

                <div className="mt-6 space-y-3">

                    <div className="flex items-center gap-3 text-gray-600">
                        <Sun size={18} />
                        {plant.light}
                    </div>

                    <div className="flex items-center gap-3 text-gray-600">
                        <Droplets size={18} />
                        {plant.water}
                    </div>

                    <div className="flex items-center gap-3 text-gray-600">
                        <Leaf size={18} />
                        Indoor
                    </div>

                </div>


                {/* Learn More */}

                <Link
                    to={`/plants/${plant.id}`}
                    className="mt-8 flex items-center gap-2 font-semibold text-[#2E7D32] transition-all group-hover:gap-3"
                >
                    Learn More
                    <ArrowRight size={18} />
                </Link>

            </div>

        </motion.div>
    );
}