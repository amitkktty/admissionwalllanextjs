"use client";

import { getRequest } from "@/app/helperFuncions";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandList,
  CommandSeparator,
} from "@/components/ui/searchCommand";
import useAppStore from "@/Store/useAppStore";
import Cookies from "js-cookie";
import { BookCheck, BookOpenCheck, School, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GoHistory } from "react-icons/go";
import { MdSettingsSuggest } from "react-icons/md";
import BarLoaderComponent from "../Common/BarLoader";
import NoResultFound from "../NoResultFound";

const EXPIRATION_DAYS = 5;

const MegaSearch = () => {
  const { isSearchOpen, setSearchOpen, toggleSearch } = useAppStore();

  const [query, setQuery] = useState(null);
  const [searchResult, setSearchResult] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]); // Cookie history
  const [sessionSearchHistory, setSessionSearchHistory] = useState([]); // In-memory
  const [sessionCache, setSessionCache] = useState({}); // Cache results in-memory
  const [isLoading, setIsLoading] = useState(false);

  const loadSearchHistory = () => {
    const cookies = Cookies.get();
    const validHistory = [];

    Object.keys(cookies).forEach((key) => {
      if (key.startsWith("search_")) {
        const data = JSON.parse(cookies[key]);
        if (new Date().getTime() < data.expiry) {
          validHistory.push(data.term);
        } else {
          Cookies.remove(key);
        }
      }
    });

    setSearchHistory(validHistory);
  };

  const handleSetSearchHistoryInCookies = () => {
    if (!query?.trim()) return;
    const trimmedQuery = query.trim();

    // Add to session history if not present
    setSessionSearchHistory((prev) =>
      prev.includes(trimmedQuery) ? prev : [trimmedQuery, ...prev]
    );

    // Cache the result if not already cached (use existing result if any)
    if (!sessionCache[trimmedQuery]) {
      setSessionCache((prev) => ({
        ...prev,
        [trimmedQuery]: searchResult,
      }));
    }

    // Set cookie
    const expiryTime =
      new Date().getTime() + EXPIRATION_DAYS * 24 * 60 * 60 * 1000;

    Cookies.set(
      `search_${trimmedQuery}`,
      JSON.stringify({ term: trimmedQuery, expiry: expiryTime }),
      { expires: EXPIRATION_DAYS }
    );

    setQuery("");
    toggleSearch();
    loadSearchHistory();
  };

  const handleClose = () => {
    setSearchOpen(false);
    setQuery(null);
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const fetchSearchResults = async (query) => {
    const data = await getRequest(`/global-search?search=${query}`);

    setSearchResult(data);

    // Cache the results
    setSessionCache((prev) => ({
      ...prev,
      [query]: data,
    }));

    // Add to session history if not present
    setSessionSearchHistory((prev) =>
      prev.includes(query) ? prev : [query, ...prev]
    );
    setIsLoading(false);
  };

  useEffect(() => {
    let timer = null;
    const trimmedQuery = query?.trim().toLowerCase();

    if (trimmedQuery && trimmedQuery?.length > 2) {
      setIsLoading(true);
      timer = setTimeout(() => {
        // Check session cache first
        if (sessionCache[trimmedQuery]) {
          setSearchResult(sessionCache[trimmedQuery]);
          setIsLoading(false);
          return;
        }
        // Not in cache: fetch from API
        fetchSearchResults(trimmedQuery);
      }, 300);
    }

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    loadSearchHistory();
  }, []);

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

  const combinedSearchHistory = [
    ...new Set([...sessionSearchHistory, ...searchHistory]),
  ];

  return (
    <>
      <CommandDialog open={isSearchOpen} onOpenChange={toggleSearch}>
        <div className=" relative overflow-hidden flex w-full mr-3 md:mt-5 items-center border rounded-full px-3">
          <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
          <input
            placeholder="Search College, Course, Exam..."
            value={query}
            onChange={handleInputChange}
            // onInput={handleInputChange}
            type="text"
            className="h-12 w-full placeholder:text-sm md:placeholder:text-[16px] border-none focus:outline-none bg-transparent py-3 mr-7 md:mr-0 text-sm"
          />
          <span title={!query?.trim().length < 3 ? "Close" : "Clear"}>
            {!query?.trim().length < 3 ? (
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

          {isLoading && (
            <div className=" absolute w-full  left-0 bottom-0 ">
              <BarLoaderComponent isMargin={false} />
            </div>
          )}
        </div>

        <CommandList>
          {!query?.trim() || query?.trim().length < 3 ? (
            <>
              {searchHistory?.length > 0 && (
                <CommandGroup heading="Recent Searches">
                  {searchHistory
                    .slice(-10)
                    .reverse()
                    .map((search, idx) => (
                      <button
                        key={idx}
                        className="flex items-center hover:underline pt-1 gap-2 px-2 text-sm cursor-pointer text-[var(--active-color)] bg-transparent border-none w-full text-left"
                        onClick={() => setQuery(search)}
                        tabIndex={0}
                        aria-label={`Search for ${search}`}
                        type="button"
                      >
                        <GoHistory className="size-3" />
                        <span>{search}</span>
                      </button>
                    ))}
                </CommandGroup>
              )}
              <CommandGroup heading="Suggestions">
                {[
                  {
                    href: "/colleges",
                    icon: <School className="size-4" />,
                    label: "Top Colleges",
                  },
                  {
                    href: "/courses",
                    icon: <BookCheck className="size-4" />,
                    label: "Top Courses",
                  },
                  {
                    href: "/exams",
                    icon: <BookOpenCheck className="size-4" />,
                    label: "Top Exams",
                  },
                ].map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center hover:underline font-semibold gap-2 text-sm px-2 pt-1 cursor-pointer text-[var(--active-color)]"
                    onClick={toggleSearch}
                    tabIndex={0}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                ))}
                {searchSuggestions.map((suggestion, idx) => (
                  <Link
                    key={suggestion.url}
                    href={suggestion.url}
                    className="flex items-center hover:underline pt-1 gap-2 px-2 text-sm cursor-pointer text-[var(--active-color)]"
                    onClick={toggleSearch}
                    tabIndex={0}
                  >
                    <MdSettingsSuggest className="size-3" />
                    <span>{suggestion.name}</span>
                  </Link>
                ))}
              </CommandGroup>
            </>
          ) : searchResult?.length > 0 && !isLoading ? (
            <CommandGroup heading="Search Results">
              {searchResult.map((data, idx) => {
                const type = data?.type?.toLowerCase();
                const url = type && data?.slug ? `/${type}s/${data.slug}` : "#";
                let icon = null;
                if (data.type === "College")
                  icon = <School className="size-4" />;
                else if (data.type === "Course")
                  icon = <BookCheck className="size-4" />;
                else if (data.type === "Exam")
                  icon = <BookOpenCheck className="size-4" />;

                // Compose display name
                let displayName = data?.name || data?.shortName || "";
                if (
                  data?.name &&
                  data?.shortName &&
                  data?.shortName !== data?.name
                ) {
                  displayName = `${data.name} [${data.shortName}]`;
                }

                return (
                  <Link
                    href={url}
                    className="flex items-center group justify-between text-sm mb-3 cursor-pointer text-[var(--active-color)]"
                    key={idx}
                    onClick={handleSetSearchHistoryInCookies}
                    tabIndex={0}
                  >
                    <span className="flex group-hover:underline items-center gap-2">
                      {icon}
                      <span>{displayName}</span>
                    </span>
                    <span className="capitalize">{data.type}</span>
                  </Link>
                );
              })}
            </CommandGroup>
          ) : (
            <CommandEmpty>
              <NoResultFound />
            </CommandEmpty>
          )}
          <CommandSeparator />
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default MegaSearch;
