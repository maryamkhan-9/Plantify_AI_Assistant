export default function GlassCard({
    children,
    className = "",
}) {
    return (
        <div
            className={`rounded-3xl bg-white shadow-2xl border border-gray-100 ${className}`}
        >
            {children}
        </div>
    );
}