import AIRecommendationCard from "./AIRecommendationCard";
import FloatingStat from "./FloatingStat";

export default function HeroVisual() {
    return (
        <div className="relative flex justify-center items-center min-h-[600px]">

            <AIRecommendationCard />

            <FloatingStat
                title="12K+"
                subtitle="Plants"
                className="absolute -top-2 -left-8"
            />

            <FloatingStat
                title="24/7"
                subtitle="AI Assistant"
                className="absolute bottom-2 -right-14 z-20"
            />

        </div>
    );
}