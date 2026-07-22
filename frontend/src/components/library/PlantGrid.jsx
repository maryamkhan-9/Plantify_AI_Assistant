import PlantLibraryCard from "./PlantLibraryCard";

export default function PlantGrid({ plants }) {
    return (
        <div className="mt-12">

            {plants.length > 0 ? (

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {plants.map((plant) => (
                        <PlantLibraryCard
                            key={plant.id}
                            plant={plant}
                        />
                    ))}

                </div>

            ) : (

                <div className="rounded-3xl border border-gray-100 bg-white p-16 text-center shadow-sm">

                    <div className="mb-4 text-5xl">
                        🌱
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900">
                        No plants found
                    </h3>

                    <p className="mt-3 text-gray-500">
                        Try searching for another plant or choose a different filter.
                    </p>

                </div>

            )}

        </div>
    );
}