import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import ExplorePlants from "../components/home/ExplorePlants";
import AIPreview from "../components/home/AIPreview";
import WhyPlantify from "../components/home/WhyPlantify";
import CTA from "../components/home/CTA";

export default function Home() {
    return (
        <>
            <Hero />
            <Features />
            <HowItWorks />
            <ExplorePlants />
            <AIPreview />
            <WhyPlantify />
            <CTA />
        </>
    );
}