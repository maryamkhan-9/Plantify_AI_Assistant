import clsx from "clsx";

export default function Button({
    children,
    variant = "primary",
    className = "",
    ...props
}) {
    const variants = {
        primary:
            "bg-[#2E7D32] text-white hover:bg-[#256C2A]",
        secondary:
            "bg-white border border-gray-300 hover:border-[#2E7D32] hover:text-[#2E7D32]",
    };

    return (
        <button
            className={clsx(
                "px-7 py-4 rounded-2xl font-semibold transition-all duration-300 hover:-translate-y-1",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}