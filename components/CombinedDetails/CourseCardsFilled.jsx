"use client";
import dynamic from "next/dynamic";

// Dynamically import components
const CourseListingCard = dynamic(() => import("../CourseListingCard"));
const CustomLoading = dynamic(() => import("../CustomLoading"));
const SearchResults = dynamic(() => import("../MajorComponents/SearchResults"));
const NoResultFound = dynamic(() => import("../NoResultFound"));
const SearchDropdown = dynamic(() => import("../test/SearchDropdown"));

// Regular imports for other modules
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import { FaListUl } from "react-icons/fa";
import { IoGridOutline } from "react-icons/io5";
import { getRequest } from "@/app/helperFuncions";
import LoadingButton from "../Common/LoadingButton";

const CourseCardsFilled = () => {
  const { selectedFilters, setSelectedFilters } = useAppStore();

  const defaultApi = `/course/list?limit=10`;

  const [courses, setCourses] = useState([]);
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
    console.log(selectedFilters, "selectedFilters");
    if (currentPage === 0) {
      setIsLoading(true);
      const data = await getRequest(api);
      setCourses(data.courseList || []);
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

        setCourses([...courses, ...data.courseList]);
      } else {
        setCourses(data.courseList || []);
        setTotalCount(data.totalCounts || 0);
        setTotalPages(data.totalPages || 0);
      }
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

  // Load more courses
  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setSelectedFilters({ ...selectedFilters, page: currentPage + 1 });
  };

  if (isLoading && courses.length === 0) return <CustomLoading />;

  return (
    <>
      {/* Top filters and controls */}
      <SearchDropdown
        page="course"
        isLoading={isLoading}
        isGridMode={isGridMode}
        setIsGridMode={setIsGridMode}
      />

      {!courses.length && <NoResultFound />}
      {/* Course count display */}
      {courses.length > 0 && !isLoading && (
        <p className="text-md -mt-3 mb-3 font-semibold">
          Showing{" "}
          <span className="text-[var(--active-color)]">{courses.length}</span>{" "}
          out of{" "}
          <span className="text-[var(--active-color)]">{totalCount}</span>{" "}
          Courses
        </p>
      )}

      {/* Course Cards */}
      <div className={`${isGridMode && "md:columns-2"}`}>
        {courses.map((course, index) => (
          <CourseListingCard
            key={index}
            object={course}
            gridMode={isGridMode}
          />
        ))}
      </div>

      {/* Load More Button */}

      <div className="flex justify-center mt-5 my-4">
        {totalPages > currentPage && (
          <LoadingButton
            onClick={handleLoadMore}
            isLoading={isLoadingMore}
            text="Load More Courses"
          />
        )}
      </div>
    </>
  );
};

export default CourseCardsFilled;
