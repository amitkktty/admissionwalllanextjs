"use client";
import useAppStore from "@/Store/useAppStore";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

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

  const handleFocus = () => {
    setResultDropdownOpen(true);
  };

  const handleBlur = () => {
    setTimeout(() => setResultDropdownOpen(false), 100);
  };

  useEffect(() => {
    setFilterSearchPageName(page);
    setSearchQuery("");
    toggleSearchReasultEmpty();
  }, [page]);

  useEffect(() => {
    if (searchQuery) {
      if (page === "college")
        setTimeout(() => fetchCollegesByQuery(searchQuery), 300);
      if (page === "course")
        setTimeout(() => fetchCoursesByQuery(searchQuery), 300);
      if (page === "exam")
        setTimeout(() => fetchExamsByQuery(searchQuery), 300);
    }
  }, [searchQuery]);

  return (
    <div className="w-full relative bg-white rounded-lg  overflow-hidden">
      <div className="flex items-center border  px-3 w-full">
        <Search className="mr-2 h-4 w-4 shrink-0 rounded-md opacity-50" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          type="search"
          placeholder="Search..."
          className="h-10 w-full border-none focus:outline-none rounded-md bg-transparent py-3 text-sm"
        />
      </div>
    </div>
  );
};

export default SearchDropdown;
