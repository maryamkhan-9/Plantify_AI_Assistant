import { motion } from "framer-motion";
import { Sparkles, Sun, Droplets, Leaf } from "lucide-react";
import GlassCard from "../common/GlassCard";
import snakePlant from "../../assets/images/hero/snake-plant.png";

export default function AIRecommendationCard() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
        >
            <GlassCard className="w-[360px] p-5">

                <div className="flex items-center justify-between mb-6">

                    <div className="flex items-center gap-2">

                        <Sparkles className="text-[#2E7D32]" size={20} />

                        <span className="font-semibold">
                            AI Recommendation
                        </span>

                    </div>

                    <span className="bg-green-100 text-[#2E7D32] px-3 py-1 rounded-full text-sm font-semibold">
                        95% Match
                    </span>

                </div>

                <img
                    src={snakePlant}
                    alt="Snake Plant"
                    className="h-48 mx-auto object-contain"
                />

                <h2 className="text-2xl font-bold mt-4">
                    Snake Plant
                </h2>

                <p className="text-gray-500 mt-2">
                    Ideal for beginners and low-light indoor spaces.
                </p>

                <div className="grid grid-cols-3 gap-3 mt-6">

                    <div className="rounded-xl bg-yellow-50 p-4 text-center">

                        <Sun className="mx-auto text-yellow-500 mb-2" />

                        <p className="text-xs">Medium Light</p>

                    </div>

                    <div className="rounded-xl bg-blue-50 p-4 text-center">

                        <Droplets className="mx-auto text-blue-500 mb-2" />

                        <p className="text-xs">Weekly</p>

                    </div>

                    <div className="rounded-xl bg-green-50 p-4 text-center">

                        <Leaf className="mx-auto text-green-600 mb-2" />

                        <p className="text-xs">Easy Care</p>

                    </div>

                </div>

            </GlassCard>
        </motion.div>
    );
}