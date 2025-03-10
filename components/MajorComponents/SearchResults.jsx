"use client";

import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";

const SearchResults = () => {
  const { isResultDropdownOpen,filterSearchPageName,searchQuery, searchReasult,setResultDropdownOpen,setSearchQuery } = useAppStore();

  const handleItemClick = () => {
    setTimeout(() => setResultDropdownOpen(false), 100);
    setSearchQuery('');
  };
  return (
    <div className=" absolute bg-white w-full top-9 rounded-md shadow-xl -left-2 px-2">
      {isResultDropdownOpen && searchReasult && searchQuery && (
        <div className="absolute px-2 pt-1 w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 max-h-52 overflow-y-auto">
          {searchReasult?.map((item, index) => (
            <Link
              href={`/${filterSearchPageName}/${
                item.id +
                "-" +
                formatString(
                  (item.college_name && item.college_name) ||
                    (item.popular_name && item.popular_name) ||
                    (item.course_name && item.course_name) ||
                    (item.course_short_name && item.course_short_name) ||
                    (item.exam_title && item.exam_title) ||
                    (item.exam_name && item.exam_name) ||
                    (item.short_name && item.short_name) 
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
                  (item.exam_name && item.exam_name) ||
                  (item.short_name && item.short_name) 
              )}
              sdfghuj
            </Link>
          ))}
        </div>
      )}

      {isResultDropdownOpen && !searchReasult && searchQuery && (
        <div className="absolute w-full border border-gray-200 bg-white shadow-lg rounded-md mt-2 z-10 px-4 py-2 text-gray-500">
          No {filterSearchPageName + "s"} found
        </div>
      )}
    </div>
  );
};

export default SearchResults;
