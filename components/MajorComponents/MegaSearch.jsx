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
import {
  BookCheck,
  BookOpenCheck,
  School,
  Search,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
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
  const [searchHistory, setSearchHistory] = useState([]); // Cookie history with URLs only
  const [sessionCache, setSessionCache] = useState({}); // Cache results in-memory
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("All"); // Tab filter: All, College, Course, Exam
  const [showAllHistory, setShowAllHistory] = useState(false); // Show all history items

  const loadSearchHistory = () => {
    const cookies = Cookies.get();
    const validHistory = [];

    Object.keys(cookies).forEach((key) => {
      if (key.startsWith("search_")) {
        const data = JSON.parse(cookies[key]);
        if (new Date().getTime() < data.expiry) {
          // Only keep if URL exists
          if (data.url) {
            validHistory.push({
              term: data.term,
              url: data.url,
              type: data.type || "Other",
              lastAccessed: data.lastAccessed || data.expiry,
            });
          } else {
            // Remove cookies without URL
            Cookies.remove(key);
          }
        } else {
          Cookies.remove(key);
        }
      }
    });

    // Sort by last accessed time (most recent first)
    validHistory.sort((a, b) => b.lastAccessed - a.lastAccessed);

    setSearchHistory(validHistory);
  };

  const handleSetSearchHistoryInCookies = (url, type, name) => {
    if (!url) return;

    // Use the name (or URL as fallback) as the unique identifier
    const itemKey = name || url;
    const currentTime = new Date().getTime();
    const expiryTime = currentTime + EXPIRATION_DAYS * 24 * 60 * 60 * 1000;

    // Set/Update cookie with URL, type, and lastAccessed time
    Cookies.set(
      `search_${itemKey}`,
      JSON.stringify({
        term: name || itemKey,
        url: url,
        type: type || "Other",
        lastAccessed: currentTime,
        expiry: expiryTime,
      }),
      { expires: EXPIRATION_DAYS }
    );

    setQuery("");
    toggleSearch();
    loadSearchHistory();
  };

  // Update lastAccessed when clicking recent search
  const handleRecentSearchClick = (searchTerm, searchUrl, searchType) => {
    const currentTime = new Date().getTime();
    const expiryTime = currentTime + EXPIRATION_DAYS * 24 * 60 * 60 * 1000;

    // Update the same cookie with new lastAccessed time
    Cookies.set(
      `search_${searchTerm}`,
      JSON.stringify({
        term: searchTerm,
        url: searchUrl,
        type: searchType || "Other",
        lastAccessed: currentTime,
        expiry: expiryTime,
      }),
      { expires: EXPIRATION_DAYS }
    );

    loadSearchHistory();
  };

  const handleClose = () => {
    setSearchOpen(false);
    setQuery(null);
    setShowAllHistory(false);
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

  // searchHistory is already sorted by lastAccessed in loadSearchHistory()
  // Filter by active tab
  const filteredSearchHistory =
    activeTab === "All"
      ? searchHistory
      : searchHistory.filter((item) => item.type === activeTab);

  // Get counts for each type
  const typeCounts = {
    All: searchHistory.length,
    College: searchHistory.filter((item) => item.type === "College").length,
    Course: searchHistory.filter((item) => item.type === "Course").length,
    Exam: searchHistory.filter((item) => item.type === "Exam").length,
  };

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
                <>
                  <CommandGroup heading="Recent Searches">
                    {/* Tabs */}
                    <div className="flex gap-2 px-2 py-2 border-b overflow-x-auto scrollbar-hide">
                      {[
                        { name: "All", icon: null },
                        {
                          name: "College",
                          icon: <School className="size-3" />,
                        },
                        {
                          name: "Course",
                          icon: <BookCheck className="size-3" />,
                        },
                        {
                          name: "Exam",
                          icon: <BookOpenCheck className="size-3" />,
                        },
                      ].map((tab) => (
                        <button
                          key={tab.name}
                          onClick={() => {
                            setActiveTab(tab.name);
                            setShowAllHistory(false); // Reset to collapsed view when switching tabs
                          }}
                          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all duration-200 ${
                            activeTab === tab.name
                              ? "bg-blue-600 text-white shadow-md"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {tab.icon}
                          <span>{tab.name}</span>
                          {typeCounts[tab.name] > 0 && (
                            <span
                              className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] ${
                                activeTab === tab.name
                                  ? "bg-white/20"
                                  : "bg-gray-200"
                              }`}
                            >
                              {typeCounts[tab.name]}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>

                    {/* Recent Search Items */}
                    {filteredSearchHistory.length > 0 ? (
                      <>
                        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 px-2 py-2">
                          {filteredSearchHistory
                            .slice(
                              0,
                              showAllHistory ? filteredSearchHistory.length : 9
                            )
                            .map((search, idx) => {
                              let typeIcon = null;
                              let typeColor = "";

                              if (search.type === "College") {
                                typeIcon = <School className="size-3" />;
                                typeColor = "text-blue-600";
                              } else if (search.type === "Course") {
                                typeIcon = <BookCheck className="size-3" />;
                                typeColor = "text-green-600";
                              } else if (search.type === "Exam") {
                                typeIcon = <BookOpenCheck className="size-3" />;
                                typeColor = "text-purple-600";
                              }

                              return (
                                <Link
                                  key={idx}
                                  href={search.url}
                                  className="flex items-center justify-between hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 gap-2 p-2 text-xs md:text-sm cursor-pointer text-gray-700 bg-gray-50 border border-gray-200 rounded-lg w-full text-left group"
                                  onClick={() =>
                                    handleRecentSearchClick(
                                      search.term,
                                      search.url,
                                      search.type
                                    )
                                  }
                                  tabIndex={0}
                                  aria-label={`Go to ${search.term}`}
                                >
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <GoHistory className="size-3 md:size-4 text-gray-500 group-hover:text-blue-600 shrink-0" />
                                    <span className="truncate group-hover:text-blue-600">
                                      {search.term}
                                    </span>
                                  </div>
                                  {typeIcon && (
                                    <div className={`shrink-0 ${typeColor}`}>
                                      {typeIcon}
                                    </div>
                                  )}
                                </Link>
                              );
                            })}
                        </div>

                        {/* View More / View Less Button */}
                        {filteredSearchHistory.length > 9 && (
                          <div className="px-2 pb-2">
                            <button
                              onClick={() => setShowAllHistory(!showAllHistory)}
                              className="w-full py-2 px-4 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group"
                            >
                              {showAllHistory ? (
                                <>
                                  <span>Show Less</span>
                                  <ChevronUp className="w-4 h-4 group-hover:translate-y-[-2px] transition-transform" />
                                </>
                              ) : (
                                <>
                                  <span>
                                    View More (
                                    {filteredSearchHistory.length - 9})
                                  </span>
                                  <ChevronDown className="w-4 h-4 group-hover:translate-y-[2px] transition-transform" />
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="px-2 py-4 text-center text-sm text-gray-500">
                        No {activeTab !== "All" ? activeTab.toLowerCase() : ""}{" "}
                        searches yet
                      </div>
                    )}
                  </CommandGroup>
                </>
              )}
              <CommandGroup heading="Quick Links">
                <div className="grid grid-cols-3 gap-2 px-2 py-2">
                  {[
                    {
                      href: "/colleges",
                      icon: <School className="size-5" />,
                      label: "Colleges",
                      color:
                        "bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700",
                    },
                    {
                      href: "/courses",
                      icon: <BookCheck className="size-5" />,
                      label: "Courses",
                      color:
                        "bg-green-50 hover:bg-green-100 border-green-200 text-green-700",
                    },
                    {
                      href: "/exams",
                      icon: <BookOpenCheck className="size-5" />,
                      label: "Exams",
                      color:
                        "bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700",
                    },
                  ].map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all duration-200 cursor-pointer ${item.color} group`}
                      onClick={toggleSearch}
                      tabIndex={0}
                    >
                      <div className="group-hover:scale-110 transition-transform duration-200">
                        {item.icon}
                      </div>
                      <span className="text-xs font-semibold">
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </CommandGroup>
              <CommandGroup heading="Popular Searches">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-2 py-2">
                  {searchSuggestions.map((suggestion, idx) => (
                    <Link
                      key={suggestion.url}
                      href={suggestion.url}
                      className="flex items-center hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 gap-2 px-3 py-2 rounded-lg border border-gray-200 text-xs md:text-sm cursor-pointer text-gray-700 bg-gray-50 group"
                      onClick={toggleSearch}
                      tabIndex={0}
                    >
                      <MdSettingsSuggest className="size-4 text-gray-500 group-hover:text-blue-600 shrink-0" />
                      <span className="group-hover:text-blue-700 flex-1">
                        {suggestion.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </CommandGroup>
            </>
          ) : isLoading ? (
            <CommandGroup heading="Searching...">
              <div className="px-2 py-6">
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="flex space-x-2">
                    <div
                      className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Searching for results...
                  </p>
                </div>
              </div>
            </CommandGroup>
          ) : searchResult?.length > 0 ? (
            <CommandGroup heading="Search Results">
              <div className="space-y-2 px-2 py-2">
                {searchResult.map((data, idx) => {
                  const type = data?.type?.toLowerCase();
                  const url =
                    type && data?.slug ? `/${type}s/${data.slug}` : "#";
                  let icon = null;
                  let bgColor = "";
                  let iconColor = "";
                  let otherData = "";

                  if (data.type === "College") {
                    icon = <School className="size-4" />;
                    bgColor = "bg-blue-50 hover:bg-blue-100 border-blue-200";
                    iconColor = "text-blue-600";
                  } else if (data.type === "Course") {
                    icon = <BookCheck className="size-4" />;
                    bgColor = "bg-green-50 hover:bg-green-100 border-green-200";
                    iconColor = "text-green-600";
                  } else if (data.type === "Exam") {
                    icon = <BookOpenCheck className="size-4" />;
                    bgColor =
                      "bg-purple-50 hover:bg-purple-100 border-purple-200";
                    iconColor = "text-purple-600";
                  }

                  // Compose display name
                  let displayName = data?.name || data?.shortName || "";
                  let shortName = null;
                  otherData = data?.cityName || "";
                  if (
                    data?.name &&
                    data?.shortName &&
                    data?.shortName !== data?.name
                  ) {
                    displayName = data.name;
                    shortName = data.shortName;
                  }

                  return (
                    <Link
                      href={url}
                      className={`flex items-start group justify-between p-3 rounded-lg border transition-all duration-200 cursor-pointer ${bgColor}`}
                      key={idx}
                      onClick={() =>
                        handleSetSearchHistoryInCookies(
                          url,
                          data.type,
                          displayName
                        )
                      }
                      tabIndex={0}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`mt-0.5 shrink-0 ${iconColor}`}>
                          {icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-sm md:text-base text-gray-900 group-hover:text-blue-700">
                              {displayName}
                            </span>
                            {shortName && (
                              <span className="text-xs px-2 py-0.5 bg-white border border-gray-300 rounded-full text-gray-600">
                                {shortName}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className=" flex items-center gap-1">
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize whitespace-nowrap ${iconColor} bg-white border`}
                        >
                          {data.type}
                        </span>
                        {otherData && (
                          <span
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize whitespace-nowrap ${iconColor} bg-white border`}
                          >
                            {otherData}
                          </span>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </CommandGroup>
          ) : (
            <CommandEmpty>
              <NoResultFound query={query?.trim()} />
            </CommandEmpty>
          )}
          <CommandSeparator />
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default MegaSearch;
