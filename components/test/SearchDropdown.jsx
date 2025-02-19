"use client";
import useAppStore from "@/Store/useAppStore";
import { Search } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const SearchDropdown = ({ page }) => {
  const [query, setQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { fetchCollegesByQuery,fetchExamsByQuery,fetchCoursesByQuery, searchReasult } = useAppStore();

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

  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  useEffect(() => {
     if (page === 'college') setTimeout(() => fetchCollegesByQuery(query), 300);
     if (page === 'course') setTimeout(() => fetchCoursesByQuery(query), 300);
     if (page === 'exam') setTimeout(() => fetchExamsByQuery(query), 300);
  }, [query]);

  return (
    <div className="w-full relative bg-white rounded-md  overflow-hidden">
      <div className="flex items-center border  px-3 w-full">
        <Search className="mr-2 h-4 w-4 shrink-0 rounded-md opacity-50" />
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

      {isDropdownOpen && searchReasult && (
        <div className="absolute px-2 pt-1 w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 max-h-48 overflow-y-auto">
          {searchReasult.map((item, index) => (
            <Link
              href={`/${page}_details/${
                item.id +
                "-" +
                removeDoubleQuotes(
                  (item.college_name && item.college_name) ||
                    (item.popular_name && item.popular_name) ||
                    (item.course_name && item.course_name) ||
                    (item.course_short_name && item.course_short_name) ||
                    (item.exam_title && item.exam_title) ||
                    (item.exam_name && item.exam_name)
                )
              }`}
              key={index}
              className="flex items-center group  justify-between text-sm mb-1 hover:underline cursor-pointer text-[var(--active-color)]"
              onClick={() => handleItemClick(item)}
            >
              {removeDoubleQuotes(
                (item.college_name && item.college_name) ||
                  (item.popular_name && item.popular_name) ||
                  (item.course_name && item.course_name) ||
                  (item.course_short_name && item.course_short_name) ||
                  (item.exam_title && item.exam_title) ||
                  (item.exam_name && item.exam_name)
              )}
            </Link>
          ))}
        </div>
      )}

      {(isDropdownOpen && !searchReasult && query) && (
        <div className="absolute w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 px-4 py-2 text-gray-500">
          No {page+'s'} found
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
