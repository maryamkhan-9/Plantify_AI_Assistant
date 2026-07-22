import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";

export default function Hero() {
    return (

        <section className="relative overflow-hidden bg-[#F7FAF7] pt-32 pb-24">
            <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-100/30 blur-[140px]" />
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-green-100 rounded-full blur-[120px] opacity-40" />

            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-100 rounded-full blur-[120px] opacity-40" />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

                <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center">

                    <HeroContent />

                    <HeroVisual />

                </div>

            </div>
        </section>
    );
}