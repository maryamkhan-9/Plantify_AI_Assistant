import SectionTitle from "../common/SectionTitle";
import PlantCard from "../common/PlantCard";
import { featuredPlants } from "../../data/plants";
import Button from "../common/Button";
import { Link } from "react-router-dom";

export default function ExplorePlants() {
    return (
        <section className="bg-white py-28">

            <div className="mx-auto max-w-7xl px-6">

                <SectionTitle
                    badge="Explore Plants"
                    title="Discover Beautiful Plants"
                    subtitle="Explore a curated collection of beginner-friendly and AI-recommended plants."
                />

                {/* Featured Plants */}

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {featuredPlants.map((plant) => (
                        <PlantCard
                            key={plant.id}
                            plant={plant}
                        />
                    ))}

                </div>


                {/* Browse Plant Library */}

                <div className="mt-16 flex justify-center">
                    <Link to="/plants">
                        <Button>
                            Browse Plant Library
                        </Button>
                    </Link>
                </div>



            </div>

        </section>
    );
}