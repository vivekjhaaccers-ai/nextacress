



"use client";

import { useState } from "react";
import { Search } from "lucide-react";

const tabs = ["Buy", "Rent", "New Launch", "Commercial", "Plots", "SCO"];

const SearchBar = () => {
  const [activeTab, setActiveTab] = useState("Buy");

  return (
    <div className="w-[70%] mx-auto rounded-xl bg-white shadow-xl border border-gray-200">

      {/* Tabs */}
      {/* do changes here  */}
      {/* flex items-center px-6 pt-4 pb-2 gap-x-10 */}
      <div className="flex flex-row justify-evenly px-6 pt-4 pb-2 gap-x-10">
        {tabs.map((tab, index) => (
          <div key={tab} className="flex items-center">

            <button
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                activeTab === tab
                  ? "bg-red-600 text-white"
                  : "text-gray-600 hover:text-red-600"
              }`}
            >
              {tab}
            </button>

            {index < tabs.length - 1 && (
              <div className="h-5 w-px bg-gray-300 mx-1" />
            )}

          </div>
        ))}
      </div>

      {/* Search Row */}
      <div className="px-4 pb-4 pt-1">

        <div className="flex items-center gap-3">

          {/* Input */}
          <div className="flex items-center flex-1 bg-white rounded-lg border border-gray-300">

            <div className="pl-4 pr-2 text-gray-400">
              <Search size={20} />
            </div>

            <input
              type="text"
              placeholder='Search "Sohna Road"'
              className="flex-1 bg-transparent py-4 px-2 text-sm text-gray-800 placeholder:text-gray-400 outline-none border-none"
            />

          </div>

          {/* Button */}
          <button className="bg-red-600 hover:bg-red-700 text-white font-medium text-sm px-10 py-4 rounded-md uppercase tracking-wider transform transition-all duration-300 hover:scale-105 active:scale-95">
            Search
          </button>

        </div>

      </div>

    </div>
  );
};

export default SearchBar;