const filters = [
    "All",
    "Indoor",
    "Outdoor",
    "Easy",
    "Moderate",
    "Difficult",
    "Flowering",
];

export default function FilterChips({ filter, setFilter }) {
    return (
        <div className="mt-8 flex flex-wrap gap-3">

            {filters.map((item) => (

                <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-full border px-5 py-2 transition-all duration-200 ${filter === item
                        ? "border-[#2E7D32] bg-[#2E7D32] text-white shadow-sm"
                        : "border-gray-200 bg-white text-gray-700 hover:border-[#2E7D32] hover:text-[#2E7D32]"
                        }`}
                >
                    {item}
                </button>

            ))}

        </div>
    );
}