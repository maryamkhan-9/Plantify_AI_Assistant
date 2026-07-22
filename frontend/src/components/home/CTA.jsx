import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../common/Button";

export default function CTA() {
    return (
        <section className="relative overflow-hidden py-32">

            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#2E7D32] via-[#388E3C] to-[#43A047]" />

            {/* Glow */}
            <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/10 blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative mx-auto max-w-5xl px-6 text-center text-white"
            >

                <span className="rounded-full bg-white/15 px-4 py-2 backdrop-blur-md">
                    🌿 Start Your Plant Journey
                </span>

                <h2 className="mt-8 text-5xl font-bold leading-tight">

                    Find Your Perfect Plant

                    <span className="block">

                        With AI

                    </span>

                </h2>

                <p className="mx-auto mt-8 max-w-2xl text-lg text-green-100">

                    Discover plants that fit your home,
                    receive personalized recommendations,
                    and grow confidently with Plantify AI.

                </p>

                <div className="mt-12 flex justify-center">

                    <Button className="bg-white !text-[#2E7D32] hover:bg-gray-100">

                        <span className="flex items-center gap-2">

                            Get Started

                            <ArrowRight size={18} />

                        </span>

                    </Button>

                </div>

            </motion.div>

        </section>
    );
}