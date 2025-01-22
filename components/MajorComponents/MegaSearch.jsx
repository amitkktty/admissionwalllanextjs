"use client";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandList,
  CommandSeparator,
} from "@/components/ui/searchCommand";
import useAppStore from "@/Store/useAppStore";
import { BookCheck, BookOpenCheck, School, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const MegaSearch = () => {
  const { isSearchOpen, setSearchOpen, toggleSearch } = useAppStore();
  const [query, setQuery] = useState(null); // State to hold input value
  const [searchResult, setSearchResult] = useState([]); // Holds search results

  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }
  // Update query when the input changes
  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };
  // Debounce the query update
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== "" && query !== null) {
        fetch(
          `/api/search?q=${query.trim()}`
        )
          .then((response) => response.json())
          .then((data) => {
            setSearchResult(data.data || []); // Ensure fallback to empty array
          })
          .catch((error) => {
            console.error("Error fetching search results:", error);
            setSearchResult([]);
          });
      } else {
        setSearchResult([]); // Clear results when query is empty
      }
    }, 300); // 300ms debounce time
    return () => clearTimeout(timer); // Cleanup timer on input change or unmount
  }, [query]);

  useEffect(() => {
    const handleKeydown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape" && isSearchOpen) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);
  return (
    <>
      <CommandDialog open={isSearchOpen} onOpenChange={toggleSearch}>
        <div className="flex w-full mr-3 items-center border rounded-full px-3">
          <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
          <input
            placeholder="Enter what you are looking for: College, Course, Specialization..."
            value={query}
            onChange={handleInputChange}
            className="h-12 w-full border-none focus:outline-none bg-transparent py-3 mr-7 md:mr-0 text-sm"
          />
        </div>
        <CommandList>
          {!query && (
            <CommandGroup heading="Suggestions">
              <Link
                href={`/colleges`}
                className="flex items-center hover:underline font-semibold gap-2 text-sm  p-2 cursor-pointer text-[var(--active-color)]"
                onClick={toggleSearch}
              >
                <School className="size-4" />
                <span>Top Colleges</span>
              </Link>
              <Link
                href={`/courses`}
                className="flex items-center hover:underline font-semibold gap-2 text-sm  p-2 cursor-pointer text-[var(--active-color)]"
                onClick={toggleSearch}
              >
                <BookCheck className="size-4" />
                <span>Top Courses</span>
              </Link>
              <Link
                href={`/exams`}
                className="flex items-center hover:underline font-semibold gap-2 text-sm  p-2 cursor-pointer text-[var(--active-color)]"
                onClick={toggleSearch}
              >
                <BookOpenCheck className="size-4" />
                <span>Top Exams</span>
              </Link>
            </CommandGroup>
          )}

          {searchResult.length > 0 ? (
            <CommandGroup heading="Search Results">
              {searchResult.map((data, index) => (
                <Link
                  href={`/${data.source_table.split("_")[1]}_details/${
                    data.id+'-'+ removeDoubleQuotes(data.name)
                  }`}
                  className="flex items-center group  justify-between text-sm mb-3 cursor-pointer text-[var(--active-color)]"
                  key={index}
                  onClick={toggleSearch}
                >
                  <span className="flex group-hover:underline items-center gap-2">
                    {data.source_table.split("_")[1] === "college" && (
                      <School className="size-4" />
                    )}
                    {data.source_table.split("_")[1] === "course" && (
                      <BookCheck className="size-4" />
                    )}
                    {data.source_table.split("_")[1] === "exam" && (
                      <BookOpenCheck className="size-4" />
                    )}

                    <span>
                      {removeDoubleQuotes(data.name)}[
                      {data.short_name && removeDoubleQuotes(data.short_name)}]
                    </span>
                  </span>
                  <span className=" capitalize">
                    {removeDoubleQuotes(data.source_table.split("_")[1])}
                  </span>
                </Link>
              ))}
            </CommandGroup>
          ) : query === null ? (
            ""
          ) : (
            <CommandEmpty>No results found.</CommandEmpty>
          )}
          <CommandSeparator />
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default MegaSearch;
