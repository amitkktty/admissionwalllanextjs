"use client";

import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";
import { useCallback, useMemo } from "react";

const SearchResults = () => {
  const {
    isResultDropdownOpen,
    filterSearchPageName,
    searchQuery,
    searchReasult,
    setResultDropdownOpen,
    setSearchQuery,
  } = useAppStore();

  const handleItemClick = useCallback(() => {
    setTimeout(() => setResultDropdownOpen(false), 300);
    setSearchQuery("");
  }, [setResultDropdownOpen, setSearchQuery]);

  // Extracts the display name for an item
  const getDisplayName = useCallback((item) => {
    return (
      item.college_name ||
      item.popular_name ||
      item.course_name ||
      item.course_short_name ||
      item.exam_title ||
      item.exam_name ||
      item.short_name ||
      "Unknown"
    );
  }, []);

  const hasResults = useMemo(
    () => isResultDropdownOpen && searchQuery,
    [isResultDropdownOpen, searchQuery]
  );

  return (
    <div className="absolute bg-white w-full top-9 rounded-md shadow-xl -left-2 px-2">
      {hasResults && searchReasult?.length > 0 && (
        <div className="absolute p-2 w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 max-h-52 overflow-y-auto">
          {searchReasult?.map((item, index) => {
            const displayName = removeDoubleQuotes(getDisplayName(item));
            return (
              <Link
                key={index}
                href={`/${filterSearchPageName}/${item.id}-${formatString(
                  displayName
                )}`}
                className="flex items-center justify-between text-sm mb-1 hover:underline cursor-pointer text-[var(--active-color)]"
                // onMouseDown={handleItemClick}
              >
                {displayName}
              </Link>
            );
          })}
        </div>
      )}

      {hasResults && (!searchReasult || searchReasult.length === 0) && (
        <div className="absolute w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 px-4 py-2 text-gray-500">
          No {filterSearchPageName}s found
        </div>
      )}
    </div>
  );
};

export default SearchResults;
