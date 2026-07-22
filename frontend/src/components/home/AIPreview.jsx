import { Bot, CheckCircle } from "lucide-react";
import Button from "../common/Button";
import ChatPreview from "./ChatPreview";
import { Link } from "react-router-dom";

export default function AIPreview() {
    return (
        <section className="py-32 bg-[#F7FAF7]">

            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <div className="grid lg:grid-cols-2 gap-24 items-center">

                    {/* Left */}

                    <div>

                        <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-[#2E7D32] font-medium">
                            AI Assistant
                        </span>

                        <h2 className="mt-6 text-5xl font-bold text-[#111827]">
                            Meet Your Personal
                            <span className="block text-[#2E7D32]">
                                Plant Expert
                            </span>
                        </h2>

                        <p className="mt-6 text-lg text-gray-600 leading-8">
                            Chat naturally with Plantify AI and receive instant,
                            personalized plant care recommendations.
                        </p>

                        <div className="space-y-4 mt-10">

                            {[
                                "Plant disease diagnosis",
                                "Watering schedules",
                                "Fertilizer recommendations",
                                "Care reminders"
                            ].map(item => (

                                <div
                                    key={item}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle className="text-[#2E7D32]" />
                                    {item}
                                </div>

                            ))}

                        </div>

                        <div className="mt-10">
                            <Link
                                to="/assistant"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#2E7D32] px-7 py-4 font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#256C2A] hover:shadow-lg"
                            >
                                <Bot size={18} />
                                Start Chatting
                            </Link>
                        </div>

                    </div>

                    {/* Right */}

                    <ChatPreview />

                </div>

            </div>

        </section>
    );
}