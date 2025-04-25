"use client";
import dynamic from 'next/dynamic';

// Dynamically import components
const CollegeListingCard = dynamic(() => import("../CollegeListingCard"));
const CustomLoading = dynamic(() => import("../CustomLoading"));
const SearchResults = dynamic(() => import("../MajorComponents/SearchResults"));
const NoResultFound = dynamic(() => import("../NoResultFound"));
const SearchDropdown = dynamic(() => import("../test/SearchDropdown"));

// Regular imports for hooks and icons
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import { FaListUl } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";

const CollegeCardsFilled = () => {
  const {
    colleges,
    fetchColleges,
    filterResultCount,
    isLoading,
    isFilterChange,
    setIsFilterChange,
    setFilterPageName,
    filterPageName,
    selectedFilters,
  } = useAppStore();

  const defaultApi = "https://api.admissionwala.com/api/test-college-by-filter";

  const [collegesData, setCollegesData] = useState([]);
  const [api, setApi] = useState(defaultApi);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(10);
  const [isGridMode, setIsGridMode] = useState(false);

  // useEffect(() => {
  //   if (!filterPageName || filterPageName !== "college") {
  //     setFilterPageName("college");
  //   }
  //   fetchColleges(collegeListingApi);
  //   console.log('startFetching')
  // }, []);

  useEffect(() => {
    let url = new URL(defaultApi);
    if (Object.keys(selectedFilters).length > 0) {
      Object.entries(selectedFilters).forEach(([key, value]) => {
        if (value) {
          url.searchParams.append(`filter[${key}]`, value);
        }
      });
    }
    setApi(url.toString());
    setStart(0);
    setEnd(10);
  }, [selectedFilters]);

  // ✅ Fetch default API on mount
  // useEffect(() => {
  //   const url = defaultApi + '?';
  //   fetchColleges(url, start, end);
  //   console.log('fetchApiCalldcfghfvdcsx',filterResultCount)
  // }, []);

  useEffect(() => {
    console.log('collegestghyjmhgfdghj3548325.', colleges.length, isFilterChange);

    if (colleges.length > 0 && !isFilterChange) {
      setCollegesData((prev) => {
        const existingIds = new Set(prev.map((college) => college.id));
        const newColleges = colleges.filter(
          (college) => !existingIds.has(college.id)
        );
        return [...prev, ...newColleges];
      });
    }
    if (isFilterChange) {
      setCollegesData(colleges);
    }

  }, [colleges]);


  // ✅ Ensure fetch is triggered on relevant state updates
  useEffect(() => {
    if (api) {
      if (isFilterChange) {
      setCollegesData([]); // Clear previous data when API changes
      setIsFilterChange(false);
      }
      fetchColleges(api, start, end);
    }
  }, [end, start, api]);

  // Load more colleges
  const handleLoadMore = () => {
    if (end + 6 < filterResultCount) {
      setStart(end);
      setEnd(end + 6);
    } else {
      setEnd(filterResultCount);
    }
  };

  if (isLoading && collegesData.length === 0) return <CustomLoading />;

  return (
    <>
      {/* Top filters and controls */}
      <div
        data-aos="fade-up"
        className="flex mb-3  z-10  py-2 gap-2 bg-gradient-to-bl from-[#ececff] to-[#d7f7d7]"
      >
        <div className="text-2xl hidden md:flex bg-white text-[var(--active-color)] rounded-md gap-2 items-center justify-center">
          <div
            onClick={() => setIsGridMode(false)}
            className={`p-2 cursor-pointer ${
              !isGridMode && "bg-[var(--active-color)] text-white"
            } rounded-md`}
          >
            <FaListUl />
          </div>
          <div
            onClick={() => setIsGridMode(true)}
            className={`p-2 cursor-pointer ${
              isGridMode && "bg-[var(--active-color)] text-white"
            } rounded-md`}
          >
            <IoGridOutline />
          </div>
        </div>
        <div className="flex-1 relative">
          <SearchDropdown page="college" />
          <SearchResults />
        </div>
        {/* <span className="hidden md:block">
          <ShortFilter />
        </span> */}
      </div>
      {!collegesData.length && !isLoading && <NoResultFound />}
      {/* College count display */}
      {collegesData.length > 0 && !isLoading && (
        <p className="text-md -mt-3 mb-3 font-semibold">
          Showing{" "}
          <span className="text-[var(--active-color)]">
            {collegesData.length}
          </span>{" "}
          out of{" "}
          <span className="text-[var(--active-color)]">
            {filterResultCount}
          </span>{" "}
          Colleges
        </p>
      )}

      {/* College Cards */}
      <div className={`${isGridMode && "md:columns-2"}`}>
        {collegesData.map((college, index) => (
          <CollegeListingCard
            key={index}
            object={college}
            GridMode={isGridMode}
          />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-5 my-4">
        {collegesData.length > 0 &&
          collegesData.length < filterResultCount &&
          (isLoading ? (
            <CustomLoading />
          ) : (
            <button
              onClick={handleLoadMore}
              className="py-2 px-3 text-xs border bg-white hover:border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
            >
              Load More Colleges
            </button>
          ))}
      </div>
    </>
  );
};

export default CollegeCardsFilled;
