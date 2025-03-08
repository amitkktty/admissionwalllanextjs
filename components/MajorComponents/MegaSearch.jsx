"use client";

import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandList,
  CommandSeparator,
} from "@/components/ui/searchCommand";
import useAppStore from "@/Store/useAppStore";
import { BookCheck, BookOpenCheck, School, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GoHistory } from "react-icons/go";
import Cookies from "js-cookie";
import { MdSettingsSuggest } from "react-icons/md";
import { button } from "@nextui-org/theme";

const EXPIRATION_DAYS = 5;

const MegaSearch = () => {
  const { isSearchOpen, setSearchOpen, toggleSearch } = useAppStore();
  const [query, setQuery] = useState(null); // State to hold input value
  const [searchResult, setSearchResult] = useState([]); // Holds search results

  const [searchHistory, setSearchHistory] = useState([]);

  const loadSearchHistory = () => {
    const cookies = Cookies.get();
    const validHistory = [];

    Object.keys(cookies).forEach((key) => {
      if (key.startsWith("search_")) {
        const data = JSON.parse(cookies[key]);
        if (new Date().getTime() < data.expiry) {
          validHistory.push(data.term);
        } else {
          Cookies.remove(key); // Remove expired cookies
        }
      }
    });

    setSearchHistory(validHistory);
  };

  const handleSetSearchHistoryInCookies = () => {
    if (!query.trim()) return;
    const expiryTime =
      new Date().getTime() + EXPIRATION_DAYS * 24 * 60 * 60 * 1000;
    Cookies.set(
      `search_${query}`,
      JSON.stringify({ term: query, expiry: expiryTime }),
      { expires: EXPIRATION_DAYS }
    );
    setQuery("");
    toggleSearch();
    loadSearchHistory(); // Reload updated history
  };

  const handleClose = () => {
    setSearchOpen(false);
    setQuery(null);
  };
  // Update query when the input changes
  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };
  // Debounce the query update
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== "" && query !== null) {
        fetch(`/api/search?q=${query.trim()}`)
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
    }, 100);
    return () => clearTimeout(timer); // Cleanup timer on input change or unmount
  }, [query]);

  const searchSuggestions = [
    { name: "Top Engineering Colleges", url: "/colleges?stream=engineering" },
    { name: "Best Private Universities", url: "/colleges?type=private" },
    {
      name: "Top Government Medical Colleges",
      url: "/colleges?stream=medical",
    },
    { name: "Best MBA Colleges", url: "/colleges?stream=mba" },
    { name: "Top Law Colleges", url: "/colleges?stream=law" },
    {
      name: "Best Colleges for AI & Data Science",
      url: "/colleges?stream=ai-data-science",
    },
    {
      name: "Top Universities Abroad for Indian Students",
      url: "/study-abroad",
    },
  ];

  useEffect(() => {
    loadSearchHistory();
  }, []);

  return (
    <>
      

      <CommandDialog open={isSearchOpen} onOpenChange={toggleSearch}>
      
        <div className="flex w-full mr-3 md:mt-5 items-center border rounded-full px-3">
          <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
          <input
            placeholder="Search College, Course, Exam..."
            value={query}
            onChange={handleInputChange}
            type="text"
            className="h-12 w-full placeholder:text-sm md:placeholder:text-[16px] border-none focus:outline-none bg-transparent py-3 mr-7 md:mr-0 text-sm"
          />
          <span title={!query ? "Close" : "Clear"}>
            {!query ? (
              <X
                onClick={handleClose}
                className=" hover:scale-110 size-6 text-red-600 cursor-pointer shrink-0"
              />
            ) : (
              <button
                onClick={() => setQuery("")}
                className=" py-1 px-2 rounded-full  text-xs text-white bg-red-600 "
              >
                Clear
              </button>
            )}
          </span>
        </div>
        <CommandList>
          {!query && (
            <>
              {searchHistory && <CommandGroup heading="Recent Searches">
                {searchHistory
                  .slice(-10)
                  .reverse()
                  .map((search, index) => (
                    <p
                      key={index}
                      className="flex items-center hover:underline pt-1 gap-2 px-2 text-sm cursor-pointer text-[var(--active-color)]"
                      onClick={() => setQuery(search)}
                    >
                      <GoHistory className="size-3" />
                      <span>{search}</span>
                    </p>
                  ))}
              </CommandGroup>}
              <CommandGroup heading="Suggestions">
                <Link
                  href={`/colleges`}
                  className="flex items-center hover:underline font-semibold gap-2 text-sm px-2 pt-1 cursor-pointer text-[var(--active-color)]"
                  onClick={toggleSearch}
                >
                  <School className="size-4" />
                  <span>Top Colleges</span>
                </Link>
                <Link
                  href={`/courses`}
                  className="flex items-center hover:underline font-semibold gap-2 text-sm px-2 pt-1 cursor-pointer text-[var(--active-color)]"
                  onClick={toggleSearch}
                >
                  <BookCheck className="size-4" />
                  <span>Top Courses</span>
                </Link>
                <Link
                  href={`/exams`}
                  className="flex items-center hover:underline font-semibold gap-2 text-sm px-2 pt-1 cursor-pointer text-[var(--active-color)]"
                  onClick={toggleSearch}
                >
                  <BookOpenCheck className="size-4" />
                  <span>Top Exams</span>
                </Link>
                {searchSuggestions.map((suggestion, index) => (
                  <Link
                    key={index}
                    href={suggestion.url}
                    className="flex items-center hover:underline pt-1 gap-2 px-2 text-sm  cursor-pointer text-[var(--active-color)]"
                    onClick={toggleSearch}
                  >
                    <MdSettingsSuggest className="size-3" />
                    <span>{suggestion.name}</span>
                  </Link>
                ))}
              </CommandGroup>
            </>
          )}

          {searchResult.length > 0 && query ? (
            <CommandGroup heading="Search Results">
              {searchResult.map((data, index) => (
                <Link
                  href={`/${data.source_table.split("_")[1]}/${
                    data.id + "-" + formatString(data.name)
                  }`}
                  className="flex items-center group  justify-between text-sm mb-3 cursor-pointer text-[var(--active-color)]"
                  key={index}
                  onClick={handleSetSearchHistoryInCookies}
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
          ) : !query ? (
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
