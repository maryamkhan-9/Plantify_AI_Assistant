import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({ onSend, loading }) {

    const [input, setInput] = useState("");

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!input.trim() || loading) {
            return;
        }

        onSend(input);

        setInput("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="border-t border-gray-100 bg-white p-4"
        >

            <div className="flex items-center gap-3">

                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Plantify AI about plants..."
                    disabled={loading}
                    className="flex-1 rounded-2xl border border-gray-200 px-5 py-4 outline-none transition focus:border-[#2E7D32] focus:ring-2 focus:ring-green-100"
                />

                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2E7D32] text-white transition hover:bg-[#256628] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Send size={20} />
                </button>

            </div>

        </form>
    );
}