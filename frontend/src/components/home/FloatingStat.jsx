import { motion } from "framer-motion";
import GlassCard from "../common/GlassCard";

export default function FloatingStat({
    title,
    subtitle,
    className,
}) {
    return (
        <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
                duration: 4,
                repeat: Infinity,
            }}
            className={className}
        >
            <GlassCard className="px-6 py-4">

                <h3 className="text-3xl font-bold text-[#2E7D32]">
                    {title}
                </h3>

                <p className="text-gray-500">
                    {subtitle}
                </p>
            </GlassCard>
        </motion.div>
    );
}