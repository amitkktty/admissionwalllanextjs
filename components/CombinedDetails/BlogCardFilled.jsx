"use client";
import { getRequest } from "@/app/helperFuncions";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import BlogListingCard from "../BlogListingCard";
import BarLoaderComponent from "../Common/BarLoader";
import LoadingButton from "../Common/LoadingButton";
import NoResultFound from "../NoResultFound";
import SearchDropdown from "../test/SearchDropdown";
const BlogCardFilled = () => {
  const { selectedFilters, setSelectedFilters } = useAppStore();

  const defaultApi = `/blog/list?limit=10`;

  const [blogs, setBlogs] = useState([]);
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
      setBlogs(data.blogs || []);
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

        setBlogs([...blogs, ...data.blogs]);
      } else {
        setBlogs(data.blogs || []);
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
        if (key === "category" && parseInt(value) === 1) {
          url += `&category=`;
        } else {
          url += `&${key}=${value}`;
        }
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
        page="news"
        isLoading={isLoading}
        isGridMode={isGridMode}
        setIsGridMode={setIsGridMode}
      />
      {isLoading && <BarLoaderComponent />}
      {!blogs.length && !isLoading && <NoResultFound />}
      {/* College count display */}
      {blogs.length > 0 && (
        <p className="text-md -mt-3 mb-3 font-semibold">
          Showing{" "}
          <span className="text-[var(--active-color)]">{blogs.length}</span> out
          of <span className="text-[var(--active-color)]">{totalCount}</span>{" "}
          Blogs
        </p>
      )}

      {/* College Cards */}
      <div className={`grid gap-5 ${isGridMode && " md:grid-cols-2"}`}>
        {blogs.map((blog, index) => (
          <BlogListingCard key={index} object={blog} GridMode={isGridMode} />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-5 my-4">
        {totalPages > currentPage && (
          <LoadingButton
            onClick={handleLoadMore}
            isLoading={isLoadingMore}
            text="Load More Blogs"
          />
        )}
      </div>
    </>
  );
};

export default BlogCardFilled;
