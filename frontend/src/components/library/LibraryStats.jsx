import { Leaf, Bot, Sparkles } from "lucide-react";

const stats = [
    {
        icon: Leaf,
        value: "12K+",
        label: "Plants"
    },
    {
        icon: Bot,
        value: "AI",
        label: "Recommendations"
    },
    {
        icon: Sparkles,
        value: "24/7",
        label: "Assistant"
    }
];

export default function LibraryStats() {
    return (
        <div className="grid gap-6 md:grid-cols-3 mb-12">

            {stats.map((item) => {

                const Icon = item.icon;

                return (

                    <div
                        key={item.label}
                        className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100"
                    >

                        <Icon
                            className="text-[#2E7D32]"
                            size={28}
                        />

                        <h2 className="mt-4 text-3xl font-bold">
                            {item.value}
                        </h2>

                        <p className="text-gray-500">
                            {item.label}
                        </p>

                    </div>

                );

            })}

        </div>
    );
}