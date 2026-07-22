import { motion } from "framer-motion";
import { ArrowRight, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import Button from "../common/Button";

export default function HeroContent() {

    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
        >
            <span className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-[#2E7D32]">
                🌿 AI-Powered Plant Recommendation
            </span>

            <h1 className="mt-8 text-6xl lg:text-7xl font-bold leading-tight">
                Find the Perfect

                <span className="block text-[#2E7D32]">
                    Plant with AI
                </span>
            </h1>

            <p className="mt-8 max-w-xl text-xl leading-9 text-gray-600">
                Discover beautiful indoor and outdoor plants,
                receive AI-powered recommendations,
                and learn exactly how to care for them.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

                <Link to="/plants">
                    <Button>
                        <span className="flex items-center gap-2">
                            Get Started
                            <ArrowRight size={18} />
                        </span>
                    </Button>
                </Link>

                <Link to="/assistant">
                    <Button variant="secondary">
                        <span className="flex items-center gap-2">
                            <Bot size={18} />
                            Talk to AI
                        </span>
                    </Button>
                </Link>

            </div>


            <div className="mt-10 flex items-center gap-3">

                <div className="flex -space-x-2">

                    <div className="h-9 w-9 rounded-full border-2 border-white bg-green-300" />

                    <div className="h-9 w-9 rounded-full border-2 border-white bg-green-400" />

                    <div className="h-9 w-9 rounded-full border-2 border-white bg-green-500" />

                </div>

                <p className="text-gray-500">
                    Trusted by plant lovers worldwide
                </p>

            </div>

        </motion.div>
    );
}