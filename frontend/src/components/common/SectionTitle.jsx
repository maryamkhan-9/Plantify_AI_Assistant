export default function SectionTitle({
    badge,
    title,
    subtitle,
}) {
    return (
        <div className="mx-auto mb-20 max-w-3xl text-center">

            {badge && (
                <span className="inline-block rounded-full bg-green-100 px-5 py-2 font-medium text-[#2E7D32]">
                    {badge}
                </span>
            )}

            <h2 className="mt-6 text-5xl font-bold text-gray-900">
                {title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
                {subtitle}
            </p>

        </div>
    );
}