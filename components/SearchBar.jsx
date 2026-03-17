



"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import axios from "axios";

const tabs = [
  { name: "Buy", link: "https://www.100acress.com/projects/buy" },
  { name: "Rent", link: "https://www.100acress.com/projects/rent" },
  { name: "New Launch", link: "https://www.100acress.com/projects/newlaunch" },
  { name: "Commercial", link: "https://www.100acress.com/projects/commercial" },
  { name: "Plots", link: "https://www.100acress.com/projects/plots" },
  { name: "SCO", link: "https://www.100acress.com/projects/sco" },
];

const numberWords = {
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
  ten: "10",
};

const getNumberFormats = (query) => {
  const formats = new Set([query.toLowerCase()]);
  const words = query.toLowerCase().split(" ");

  words.forEach((w) => {
    if (numberWords[w]) formats.add(numberWords[w]);
  });

  return Array.from(formats);
};

const SearchBar = () => {
  const [search, setsearch] = useState("");
  const [activeTab, setActiveTab] = useState("Buy");
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [previousSearches, setPreviousSearches] = useState([]);

  const debounceRef = useRef(null);

  // Load previous searches
  useEffect(() => {
    const stored = localStorage.getItem("previousSearches");
    if (stored) setPreviousSearches(JSON.parse(stored));
  }, []);

  // Save search history
  const saveSearch = (query) => {
    const updated = [query, ...previousSearches.filter((s) => s !== query)].slice(0, 10);
    setPreviousSearches(updated);
    localStorage.setItem("previousSearches", JSON.stringify(updated));
  };

  // Fetch suggestions
  const performSearch = async (query) => {
    try {
      const formats = getNumberFormats(query);

      const response = await axios.post(
        "https://www.100acress.com/api/search/suggestions",
        { terms: formats }
      );

      const results = response?.data?.suggestions || [];

      const unique = new Map();

      results.forEach((r) => {
        const key = `${r.type}-${r.text}`;
        if (!unique.has(key)) unique.set(key, r);
      });

      setSuggestions(Array.from(unique.values()));

    } catch (err) {
      console.error("search error", err);
    }
  };

  // Debounce search
  useEffect(() => {

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {

      if (searchQuery.trim()) {
        performSearch(searchQuery);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
      }

    }, 300);

    return () => clearTimeout(debounceRef.current);

  }, [searchQuery]);

  // Handle search
  const handleSearch = (value) => {

    const query = value || searchQuery;

    if (!query.trim()) return;

    saveSearch(query);

    const searchData = {
      query: query,
      location: "",
      collectionName: activeTab,
    };

    const key = encodeURIComponent(JSON.stringify(searchData));

    window.location.href = `/searchdata/${key}`;
  };

  // Suggestion click
  const handleSuggestionClick = (suggestion) => {

    const text = suggestion.text;

    setShowSuggestions(false);
    setSearchQuery(text);

    handleSearch(text);
  };

  return (
    <div className="w-[70%] mx-auto rounded-xl bg-white shadow-xl border border-gray-200">

      {/* Tabs */}
      <div className="flex flex-row justify-evenly px-6 pt-4 pb-2 gap-x-10">

        {tabs.map((tab, index) => (

          <div key={tab.name} className="flex items-center">

            <Link
              href={tab.link}
              onClick={() => setActiveTab(tab.name)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                activeTab === tab.name
                  ? "bg-red-600 text-white"
                  : "text-gray-600 hover:text-red-600"
              }`}
            >
              {tab.name}
            </Link>

            {index < tabs.length - 1 && (
              <div className="h-5 w-px bg-gray-300 mx-1" />
            )}

          </div>

        ))}

      </div>

      {/* Search Row */}
      <div className="px-4 pb-4 pt-1 relative">

        <div className="flex items-center gap-3">

          {/* Input */}
          <div className="flex items-center flex-1 bg-white rounded-lg border border-gray-300">

            <div className="pl-4 pr-2 text-gray-400">
              <Search size={20} />
            </div>

            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              type="text"
              placeholder='Search "Sohna Road"'
              className="flex-1 bg-transparent py-4 px-2 text-sm text-gray-800 placeholder:text-gray-400 outline-none border-none"
            />

          </div>

          {/* Button */}
          <button
            onClick={() => handleSearch()}
            className="bg-red-600 hover:bg-red-700 text-white font-medium text-sm px-10 py-4 rounded-md uppercase tracking-wider transform transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Search
          </button>

        </div>

        {/* Suggestions */}
        {showSuggestions && suggestions.length > 0 && (

          <div className="absolute w-full bg-white border mt-2 rounded-lg shadow-lg z-50">

            {suggestions.slice(0, 5).map((s, i) => (

              <div
                key={i}
                onClick={() => handleSuggestionClick(s)}
                className="px-4 py-3 text-sm hover:bg-gray-100 cursor-pointer"
              >
                {s.text}
              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default SearchBar;