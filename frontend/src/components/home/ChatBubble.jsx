export default function ChatBubble({ user, text }) {
    return (
        <div
            className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${user
                    ? "ml-auto bg-[#2E7D32] text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
        >
            {text}
        </div>
    );
}