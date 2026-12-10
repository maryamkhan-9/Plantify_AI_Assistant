import { API_URL } from "../services/api";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Bot, Sparkles, Leaf } from "lucide-react";

import ChatWindow from "../components/assistant/ChatWindow";
import ChatInput from "../components/assistant/ChatInput";

export default function AIAssistant() {

    const [searchParams] = useSearchParams();

    const plantId = searchParams.get("plant");
    const [plant, setPlant] = useState(null);
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content:
                "Hi! I'm Plantify AI 🌿 Ask me anything about plants, watering, sunlight, or plant care."
        }
    ]);
    useEffect(() => {

        if (!plantId) {
            return;
        }

        const fetchPlant = async () => {

            try {

                const response = await fetch(
                    `${API_URL}/api/plants/${plantId}`
                );

                if (!response.ok) {
                    throw new Error("Failed to load plant");
                }

                const data = await response.json();

                setPlant(data);

                setMessages([
                    {
                        role: "assistant",
                        content:
                            `Hi! 🌿 I'm ready to help you with ${data.common_name}. Ask me anything about its watering, sunlight, care, or other requirements.`
                    }
                ]);

            } catch (error) {

                console.error(
                    "Failed to load plant context:",
                    error
                );

            }

        };

        fetchPlant();

    }, [plantId]);

    const [loading, setLoading] = useState(false);

    const sendMessage = async (question) => {
        if (!question.trim() || loading) return;

        const userMessage = {
            role: "user",
            content: question,
        };

        setMessages((previous) => [
            ...previous,
            userMessage,
        ]);

        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/api/chat`,
                {
                    method: "POST",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        question: question,
                        plant: plant?.common_name || null
                    }),
                }
            );

            console.log("HTTP Status:", response.status);

            const data = await response.json();

            console.log("Backend Response:", data);

            if (!response.ok) {
                throw new Error(
                    data.detail || "Failed to get AI response"
                );
            }

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        data.answer ||
                        data.response ||
                        data.message ||
                        "I received your question, but no response was returned.",
                },
            ]);

        } catch (error) {
            console.error("AI Assistant Error:", error);

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        `Sorry, I couldn't process your request. ${error.message}`,
                },
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (

        <main className="min-h-screen bg-[#F7FAF7] px-6 pb-20 pt-32">

            <div className="mx-auto max-w-5xl">

                {/* Header */}

                <div className="mb-8 text-center">

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-[#2E7D32]">

                        <Bot size={32} />

                    </div>

                    <h1 className="mt-5 text-4xl font-bold text-[#111827]">

                        Plantify AI Assistant

                    </h1>

                    <p className="mx-auto mt-3 max-w-xl text-gray-600">

                        Your intelligent plant companion. Get personalized
                        advice about plant care, watering, sunlight, and more.

                    </p>

                </div>


                {/* Chat Container */}

                <div className="flex h-[650px] flex-col overflow-hidden rounded-3xl border border-gray-100 bg-[#F9FBF9] shadow-xl">

                    {/* Chat Header */}

                    <div className="flex items-center gap-4 border-b border-gray-100 bg-white px-6 py-5">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-[#2E7D32]">

                            <Leaf size={22} />

                        </div>

                        <div>

                            <h2 className="font-bold text-gray-900">

                                Plantify AI

                            </h2>

                            <div className="flex items-center gap-2 text-sm text-green-600">

                                <span className="h-2 w-2 rounded-full bg-green-500" />

                                AI Assistant Online

                            </div>

                        </div>

                        <Sparkles
                            className="ml-auto text-[#2E7D32]"
                            size={22}
                        />

                    </div>


                    {/* Messages */}

                    <ChatWindow
                        messages={messages}
                        loading={loading}
                    />


                    {/* Input */}

                    <ChatInput
                        onSend={sendMessage}
                        loading={loading}
                    />

                </div>

            </div>

        </main>
    );
}