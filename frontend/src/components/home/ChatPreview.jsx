import ChatBubble from "./ChatBubble";
import GlassCard from "../common/GlassCard";

export default function ChatPreview() {
    return (
        <GlassCard className="w-[430px] p-6">

            <h3 className="font-semibold text-lg mb-5">
                🌿 Plantify AI
            </h3>

            <div className="space-y-4">

                <ChatBubble
                    user
                    text="Why are my Monstera leaves turning yellow?"
                />

                <ChatBubble
                    text="Yellow leaves usually indicate overwatering. Let the soil dry before watering again."
                />

                <ChatBubble
                    user
                    text="How much sunlight does it need?"
                />

                <ChatBubble
                    text="Bright indirect sunlight for about 6 hours is ideal."
                />

            </div>

        </GlassCard>
    );
}