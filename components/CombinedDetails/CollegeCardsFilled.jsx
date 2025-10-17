"use client";
import dynamic from "next/dynamic";

// Dynamically import components
const CollegeListingCard = dynamic(() => import("../CollegeListingCard"));
const CustomLoading = dynamic(() => import("../CustomLoading"));

const NoResultFound = dynamic(() => import("../NoResultFound"));
const SearchDropdown = dynamic(() => import("../test/SearchDropdown"));

// Regular imports for hooks and icons
import { getRequest } from "@/app/helperFuncions";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import BarLoaderComponent from "../Common/BarLoader";
import LoadingButton from "../Common/LoadingButton";

const CollegeCardsFilled = () => {
  const { selectedFilters, setSelectedFilters } = useAppStore();

  const defaultApi = `/college/list?limit=10`;

  const [colleges, setColleges] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);

  const [isGridMode, setIsGridMode] = useState(false);

  let fetchId = null;
  const fetchData = async (api = defaultApi) => {
    if (fetchId) {
      clearTimeout(fetchId);
    }
    if (currentPage === 0) {
      setIsLoading(true);
      const data = await getRequest(api);
      setColleges(data.colleges || []);
      setTotalCount(data.totalCounts || 0);
      setTotalPages(data.totalPages || 0);
      setCurrentPage(data.page || 1);
      setIsLoading(false);
      return;
    }

    fetchId = setTimeout(async () => {
      setIsLoading(true);

      const data = await getRequest(api);
      if (isLoadingMore) {
        // Ensure each college has a unique key/id (e.g., by id or slug)
        // const mergedColleges = [...colleges, ...data.colleges].reduce((acc, curr) => {
        //   // Use 'id' as unique key, fallback to 'slug' if needed
        //   const key = curr.id || curr.slug;
        //   if (!acc.map.has(key)) {
        //     acc.map.set(key, true);
        //     acc.list.push(curr);
        //   }
        //   return acc;
        // }, { list: [], map: new Map() }).list;
        // setColleges(mergedColleges);

        setColleges([...colleges, ...data.colleges]);
      } else {
        setColleges(data.colleges || []);
      }
      setTotalCount(data.totalCounts || 0);
      setTotalPages(data.totalPages || 0);
      setCurrentPage(data.page || 1);
      setIsLoading(false);
      setIsLoadingMore(false);
    }, 300);
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let url = "";
    if (Object.keys(selectedFilters).length > 0) {
      Object.entries(selectedFilters).forEach(([key, value]) => {
        url += `&${key}=${value}`;
      });
    }
    if (url) fetchData(defaultApi + url);
  }, [selectedFilters]);

  // Load more colleges
  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setSelectedFilters({ ...selectedFilters, page: currentPage + 1 });
  };

  return (
    <>
      {/* Top filters and controls */}

      <SearchDropdown
        page="college"
        isLoading={isLoading}
        isGridMode={isGridMode}
        setIsGridMode={setIsGridMode}
      />
      {isLoading && <BarLoaderComponent />}
      {!colleges.length && !isLoading && <NoResultFound />}

      {/* College count display */}
      {colleges.length > 0 && (
        <p className="text-md -mt-3 mb-3 font-semibold">
          Showing{" "}
          <span className="text-[var(--active-color)]">{colleges.length}</span>{" "}
          out of{" "}
          <span className="text-[var(--active-color)]">{totalCount}</span>{" "}
          Colleges
        </p>
      )}

      {/* College Cards */}
      <div className={`grid gap-5 ${isGridMode && " md:grid-cols-2"}`}>
        {colleges.map((college, index) => (
          <CollegeListingCard
            key={index}
            object={college}
            GridMode={isGridMode}
          />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-5 my-4">
        {totalPages > currentPage && (
          <LoadingButton
            onClick={handleLoadMore}
            isLoading={isLoadingMore}
            text="Load More Colleges"
          />
        )}
      </div>
    </>
  );
};

export default CollegeCardsFilled;
