"use client";
import { useEffect, useState, useRef } from "react";
import { Search } from "lucide-react";
import useAppStore from "@/Store/useAppStore";

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

const SearchDropdown = ({ page }) => {
  const {
    fetchCollegesByQuery,
    fetchExamsByQuery,
    fetchCoursesByQuery,
    setResultDropdownOpen,
    setFilterSearchPageName,
    searchQuery,
    setSearchQuery,
    toggleSearchReasultEmpty,
  } = useAppStore();

  const inputRef = useRef(null);
  const blurTimeout = useRef(null);
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const handleFocus = () => setResultDropdownOpen(true);

  const handleBlur = () => {
    blurTimeout.current = setTimeout(() => setResultDropdownOpen(false), 300);
  };

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
    clearTimeout(blurTimeout.current);
  };

  useEffect(() => {
    setFilterSearchPageName(page);
    setSearchQuery("");
    toggleSearchReasultEmpty();
  }, [page]);

  useEffect(() => {
    if (!debouncedSearchQuery) return;

    const fetchResults = {
      college: fetchCollegesByQuery,
      course: fetchCoursesByQuery,
      exam: fetchExamsByQuery,
    }[page];

    fetchResults?.(debouncedSearchQuery);
  }, [debouncedSearchQuery]);

  return (
    <div className="relative w-full bg-white rounded-lg">
      <div className="flex items-center border px-3 w-full">
        <Search className="mr-2 h-4 w-4 opacity-50" />
        <input
          ref={inputRef}
          value={searchQuery}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          type="search"
          placeholder={`Search ${page}s...`}
          className="h-10 w-full border-none focus:outline-none bg-transparent py-3 text-sm rounded-md"
        />
      </div>
    </div>
  );
};

export default SearchDropdown;
