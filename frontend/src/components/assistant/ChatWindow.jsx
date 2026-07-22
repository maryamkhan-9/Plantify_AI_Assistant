export default function ChatWindow({ messages, loading }) {
    return (
        <div className="flex-1 overflow-y-auto space-y-5 p-6">

            {messages.map((message, index) => (
                <div
                    key={index}
                    className={`flex ${message.role === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                >
                    <div
                        className={`max-w-[75%] rounded-2xl px-5 py-4 ${message.role === "user"
                                ? "bg-[#2E7D32] text-white rounded-br-md"
                                : "bg-white border border-gray-100 text-gray-700 shadow-sm rounded-bl-md"
                            }`}
                    >
                        {message.content}
                    </div>
                </div>
            ))}

            {loading && (
                <div className="flex justify-start">
                    <div className="rounded-2xl rounded-bl-md bg-white border border-gray-100 px-5 py-4 shadow-sm text-gray-500">
                        Plantify AI is thinking...
                    </div>
                </div>
            )}

        </div>
    );
}