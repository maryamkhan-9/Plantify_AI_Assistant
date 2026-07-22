import {
    Bot,
    Sparkles,
    BookOpen,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionTitle from "../common/SectionTitle";

const features = [
    {
        icon: Bot,
        title: "AI Plant Assistant",
        desc: "Ask anything about plant care and receive instant AI-powered guidance.",
        link: "/assistant",
        action: "Talk to AI",
    },
    {
        icon: Sparkles,
        title: "Smart Recommendations",
        desc: "Get personalized plant suggestions based on your lifestyle and preferences.",
        link: "/plants",
        action: null,
    },
    {
        icon: BookOpen,
        title: "Plant Library",
        desc: "Browse hundreds of plants with detailed care guides and growing information.",
        link: "/plants",
        action: "Explore Library",
    },
];

export default function Features() {
    return (
        <section
            id="features"
            className="py-28 bg-white"
        >
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    badge="Features"
                    title="Everything You Need to Grow Better"
                    subtitle="Plantify combines AI, plant knowledge, and personalized recommendations into one seamless experience."
                />

                <div className="grid lg:grid-cols-3 gap-8">

                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                whileHover={{ y: -10 }}
                                className="group"
                            >

                                <Link
                                    to={feature.link}
                                    className="block h-full rounded-3xl border border-gray-100 bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
                                >

                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-[#2E7D32]">
                                        <Icon size={30} />
                                    </div>

                                    <h3 className="mt-8 text-2xl font-bold text-[#111827]">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-4 text-gray-600 leading-8">
                                        {feature.desc}
                                    </p>

                                    {feature.action && (
                                        <div className="mt-8 flex items-center gap-2 font-semibold text-[#2E7D32]">
                                            {feature.action}
                                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                                →
                                            </span>
                                        </div>
                                    )}

                                </Link>

                            </motion.div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}