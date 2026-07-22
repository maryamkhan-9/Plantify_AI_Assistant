import { Search } from "lucide-react";

export default function SearchBar({ search, setSearch }) {
    return (
        <div className="relative mt-10">

            <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
            />

            <input
                type="text"
                placeholder="Search plants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-white py-4 pl-14 pr-6 shadow-sm outline-none focus:border-[#2E7D32]"
            />

        </div>
    );
}