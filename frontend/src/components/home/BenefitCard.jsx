import { motion } from "framer-motion";

export default function BenefitCard({
    icon,
    title,
    description
}) {
    return (
        <motion.div
            whileHover={{
                y: -10,
                scale: 1.02
            }}
            className="rounded-3xl bg-white p-8 shadow-lg border border-gray-100 transition-all"
        >
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-[#2E7D32]">

                {icon}

            </div>

            <h3 className="text-2xl font-bold text-[#111827]">

                {title}

            </h3>

            <p className="mt-4 text-gray-600 leading-7">

                {description}

            </p>

        </motion.div>
    );
}