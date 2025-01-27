'use client';
import { Search } from "lucide-react";
import React, { useState } from "react";

const SearchDropdown = ({ items = [] }) => {
  const [query, setQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredItems = items
    .filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const aStartsWith = a.toLowerCase().startsWith(query.toLowerCase());
      const bStartsWith = b.toLowerCase().startsWith(query.toLowerCase());

      if (aStartsWith && !bStartsWith) return -1;
      if (!aStartsWith && bStartsWith) return 1; 
      return a.localeCompare(b); 
    });

  const handleItemClick = (item) => {
    setQuery(item); 
    setTimeout(() => setIsDropdownOpen(false), 100);
  };

  const handleFocus = () => {
    setIsDropdownOpen(true);
  };

  const handleBlur = () => {
    setTimeout(() => setIsDropdownOpen(false), 100);
  };

  return (
    <div className="w-full relative">
      <div className="flex items-center border rounded-lg px-3 w-full">
        <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          type="search"
          placeholder="Search..."
          className="h-10 w-full border-none focus:outline-none rounded-md bg-transparent py-3 text-sm"
        />
      </div>

      {isDropdownOpen && filteredItems.length > 0 && (
        <div className="absolute w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 max-h-48 overflow-y-auto">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="px-4 py-2 hover:bg-indigo-100 cursor-pointer"
              onClick={() => handleItemClick(item)} 
            >
              {item}
            </div>
          ))}
        </div>
      )}

      {isDropdownOpen && filteredItems.length === 0 && (
        <div className="absolute w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 px-4 py-2 text-gray-500">
          No results found
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
