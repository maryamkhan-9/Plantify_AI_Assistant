import { motion } from "framer-motion";
import { Bot, Leaf, Sparkles, ShieldCheck } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

const benefits = [
    {
        icon: Bot,
        title: "AI Powered",
        text: "Receive intelligent plant recommendations tailored to your environment and preferences.",
    },
    {
        icon: Leaf,
        title: "12,000+ Plants",
        text: "Explore thousands of indoor, outdoor, flowering, medicinal, and ornamental plants.",
    },
    {
        icon: Sparkles,
        title: "Smart Care",
        text: "Get watering schedules, sunlight tips, and fertilizer recommendations instantly.",
    },
    {
        icon: ShieldCheck,
        title: "Reliable Information",
        text: "Every recommendation is grounded in curated, verified plant knowledge.",
    },
];

export default function WhyPlantify() {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-white py-28">

            {/* Background Glow */}
            <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-green-50 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-50 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6">

                <SectionTitle
                    badge="Why Plantify"
                    title={
                        <>
                            Everything You Need
                            <br />
                            <span className="text-[#2E7D32]">
                                In One Platform
                            </span>
                        </>
                    }
                    subtitle="Plantify combines AI, plant knowledge, and beautiful design to make plant care simple for everyone."
                />

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {benefits.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.1,
                                }}
                                whileHover={{
                                    y: -8,
                                }}
                                className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:border-green-100 hover:shadow-2xl"
                            >
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-100 to-emerald-50 text-[#2E7D32] shadow-inner transition-transform duration-300 group-hover:scale-110">
                                    <Icon size={28} strokeWidth={2} />
                                </div>

                                <h3 className="mt-6 text-xl font-bold text-[#111827]">
                                    {item.title}
                                </h3>

                                <p className="mt-4 leading-7 text-gray-600">
                                    {item.text}
                                </p>
                            </motion.div>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}