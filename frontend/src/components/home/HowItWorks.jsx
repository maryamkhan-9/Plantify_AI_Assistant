import { Search, Bot, Leaf } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import { motion } from "framer-motion";

const steps = [
    {
        icon: Search,
        title: "Choose Preferences",
        desc: "Select your environment, lighting, and experience level.",
    },
    {
        icon: Bot,
        title: "AI Recommends",
        desc: "Plantify analyzes your needs and finds the perfect plants.",
    },
    {
        icon: Leaf,
        title: "Grow Successfully",
        desc: "Receive personalized care guides and ongoing AI support.",
    },
];

export default function HowItWorks() {
    return (
        <section className="py-28 bg-[#F7FAF7]">
            <div className="max-w-7xl mx-auto px-6">

                <SectionTitle
                    badge="How It Works"
                    title="Three Simple Steps"
                    subtitle="Finding the perfect plant has never been easier."
                />

                <div className="grid md:grid-cols-3 gap-10 relative">

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="relative text-center"
                            >
                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-[#2E7D32] shadow-lg">
                                    <Icon size={34} />
                                </div>

                                <h3 className="mt-6 text-2xl font-bold">
                                    {step.title}
                                </h3>

                                <p className="mt-4 text-gray-600 leading-7">
                                    {step.desc}
                                </p>

                                <div className="mt-6 text-4xl font-bold text-green-200">
                                    0{index + 1}
                                </div>
                            </motion.div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}