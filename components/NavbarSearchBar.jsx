"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NavbarSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    // Navigate without page reload
    router.push(`/search?query=${encodeURIComponent(query)}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center bg-white rounded-full shadow-lg px-4 py-2 w-[420px]"
    >
      {/* Search Icon */}
      <span className="text-gray-500 mr-2">🔍</span>

      {/* Input */}
      <input
        type="text"
        placeholder="Search City, Project, Builder..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 outline-none text-gray-700"
      />

      {/* Button */}
      <button
        type="submit"
        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full transition"
      >
        Search
      </button>
    </form>
  );
}