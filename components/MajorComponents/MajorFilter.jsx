"use client";

import { getRequest, removeDoubleQuotes } from "@/app/helperFuncions";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { AiOutlineClear } from "react-icons/ai";
import { FiFilter } from "react-icons/fi";
import { VscGitStashApply } from "react-icons/vsc";
import FilterLoading from "../Common/FilterLoading";
import { Input } from "../ui/input";

const CollapsibleFilter = ({
  category,
  items,
  searchQuery,
  selectedFilters,
  handleSearchChange,
  handleCheckboxChange,
  isOpen,
  onOpen,
  filterPageName,
}) => {
  // Move hooks to the top level, not inside any condition

  const contentRef = useRef(null);
  const filteredItems = items;

  // Early return for Application Date
  if (category === "Application Date") return null;

  // Update the filteredItems when items prop changes
  // useEffect(() => {
  //   setFilteredItems(items);
  // }, [items]);

  const handleSearchInputChange = (event) => {
    const query = event.target.value.toLowerCase();
    setFilteredItems(
      items.filter((item) => item.name.toLowerCase().includes(query))
    );
    handleSearchChange(category, event);
  };
  let categoryName = category?.toLowerCase();
  if (
    (filterPageName === "news" || filterPageName === "blog") &&
    category === "Sort By"
  ) {
    categoryName = "sortBy";
  }

  return (
    <div className="mb-2 border overflow-hidden bg-white rounded-lg">
      <div
        className="flex justify-between items-center px-2 pr-4 py-1 bg-gray-100 md:bg-white cursor-pointer"
        // onClick={() => onOpen(category)}
      >
        <h2 className="text-md capitalize font-semibold">{category}</h2>
        <button>{isOpen ? "−" : "+"}</button>
      </div>

      <div
        ref={contentRef}
        className={`overflow-hidden  transition-[height] duration-300 ease-in-out ${
          isOpen ? "!h-[270px]" : "!h-0"
        }`}
        // style={{
        //   maxHeight: isOpen ? contentRef.current?.scrollHeight : 0,
        // }}
      >
        <div className="p-3">
          <Input
            placeholder={`Search ${category}s...`}
            type="search"
            value={searchQuery}
            onChange={handleSearchInputChange}
            className="w-full mb-2"
          />
          <div className="max-h-[200px] pr-1 overflow-y-auto">
            {filteredItems?.map((item, index) => (
              <div
                key={index}
                onClick={() => handleCheckboxChange(categoryName, item.id)}
                className="flex justify-between items-center gap-2 px-1 py-1 pb-[2px] hover:bg-blue-100"
              >
                <input
                  type="checkbox"
                  id={`${category}-${index}`}
                  className="size-4 cursor-pointer"
                  checked={selectedFilters[categoryName] === item.id} // Check if the category has this item.id
                />
                <label className="flex justify-between text-sm w-full  cursor-pointer">
                  <span>
                    {removeDoubleQuotes(item.name)}
                    {category === "duration" && " years"}
                  </span>
                  {filterPageName !== "news" && filterPageName !== "blog" && (
                    <span className="text-gray-500">{item.count}</span>
                  )}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MajorFilter = () => {
  const {
    isFilterOpen,
    setFilterOpen,
    setSelectedFilters,
    filterSearchParams,
    filterPageName,
  } = useAppStore();

  const [selectedFilters, setSelectedFiltersComponent] = useState({});
  const [filterData, setFilterData] = useState([]);
  const [searchQueries, setSearchQueries] = useState({});
  const [openCategory, setOpenCategory] = useState("stream"); // Default open category
  const searchParams = filterSearchParams || {};
  const [isFilterLoading, setIsFilterLoading] = useState(false);
  const [isFilterChange, setIsFilterChange] = useState(false);

  useEffect(() => {
    const hasValue = Object.values(selectedFilters).some((value) => {
      return value !== "" && value !== null && value !== undefined;
    });
    setIsFilterChange(hasValue);

    setSelectedFilters(selectedFilters);
  }, [selectedFilters, setIsFilterChange]);

  const handleCheckboxChange = (category, itemId) => {
    if (!category) return;

    setSelectedFiltersComponent((prev) => ({
      ...prev,
      [category]: prev[category] === itemId ? "" : itemId,
    }));
  };

  // Handle search changes
  const handleSearchChange = (category, event) => {
    setSearchQueries((prev) => ({
      ...prev,
      [category]: event.target.value,
    }));
  };

  // Toggle category visibility
  const handleOpen = (category) => {
    setOpenCategory((prev) => (prev === category ? null : category));
  };

  // Close filters
  const handleFilterClear = () => {
    setSelectedFiltersComponent({});
    setSearchQueries({});
    setOpenCategory(null);
    setSelectedFilters({
      a2test: "",
    });
    // setFilterOpen(false);
  };
  const handleFilterClose = () => {
    setFilterOpen(false);
  };

  useEffect(() => {
    const fetchFilterData = async () => {
      setIsFilterLoading(true);
      const filterDataResponse = await getRequest(`/${filterPageName}/filter`);
      setFilterData(filterDataResponse);
      setIsFilterLoading(false);
    };
    if (filterPageName) {
      setFilterData([]);
      setSelectedFilters({});
      fetchFilterData();
    }

    if (filterPageName === "college") {
      fetchFilterData();
      const courseId = searchParams["course_id"] || "";
      const streamId = searchParams["stream_id"] || "";
      const stateId = searchParams["state_id"] || "";
      const cityId = searchParams["city_id"] || "";

      if (courseId || streamId || stateId || cityId) setIsFilterChange(true);

      setSelectedFiltersComponent((prev) => ({
        ...prev,
        course: courseId,
        stream: streamId,
        state: stateId,
        city: cityId,
      }));
    }
    if (filterPageName === "course") {
      const degreeId = searchParams["degree_id"] || "";
      const streamId = searchParams["stream_id"] || "";
      const stateId = searchParams["duration_id"] || "";
      // const cityId = searchParams["city_id"] || "";
      if (degreeId || streamId || stateId) setIsFilterChange(true);

      setSelectedFiltersComponent((prev) => ({
        ...prev,
        degree: degreeId,
        stream: streamId,
        duration: stateId,
      }));
    }
  }, [filterPageName]);

  if (isFilterLoading) return <FilterLoading />;

  return (
    <div
      className={`fixed ${
        isFilterOpen
          ? " bg-white h-full min-w-[100vw] min-h-screen w-full overflow-y-auto"
          : "hidden"
      } md:block md:static top-0 z-[11111] md:z-0 left-0 px-2 md:px-0 md:size-full`}
    >
      <p className="font-bold md:hidden py-2 items-center text-2xl flex gap-1">
        <FiFilter className=" text-[var(--active-color)]" />
        Filters
      </p>

      <div className="flex justify-between fixed md:static w-full left-0 px-2 md:px-2 z-10 bottom-0 gap-2 md:mb-2">
        <button
          onClick={handleFilterClose}
          className="flex md:hidden py-4 border bg-red-600 hover:bg-red-700 text-white my-2 w-full justify-center rounded-lg items-center gap-2"
        >
          Close
        </button>
        <p className="font-semibold items-center hidden md:flex gap-1">
          <FiFilter className="text-2xl text-[var(--active-color)]" />
          Filters
        </p>
        {isFilterChange && (
          <button
            onClick={handleFilterClear}
            className="flex md:hover:underline py-4 md:py-0 border md:border-none md:text-red-500 md:font-semibold bg-slate-200 my-2 md:my-0 hover:bg-slate-100 md:bg-transparent md:hover:bg-transparent w-full justify-center md:justify-end rounded-lg items-center gap-2 text-[var(--active-color)]"
          >
            <AiOutlineClear /> Clear all
          </button>
        )}
        <button
          onClick={() => setFilterOpen(false)}
          className="flex md:hidden py-4 border bg-[var(--active-color)] text-white my-2 w-full justify-center rounded-lg items-center gap-2"
        >
          <VscGitStashApply /> Apply all
        </button>
      </div>

      <div className="overflow-y-auto max-h-[calc(100vh-140px)]">
        {filterData?.length > 0 &&
          filterData?.map((item, index) => (
            <>
              <CollapsibleFilter
                key={index}
                category={item?.name}
                items={item?.data || []}
                searchQuery={searchQueries[item?.name] || ""}
                selectedFilters={selectedFilters}
                handleSearchChange={handleSearchChange}
                handleCheckboxChange={handleCheckboxChange}
                isOpen={true} // Always open for now, update logic if needed
                onOpen={handleOpen}
                filterPageName={filterPageName}
              />
            </>
          ))}
      </div>
    </div>
  );
};

export default MajorFilter;
