"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { AiOutlineClear } from "react-icons/ai";
import { VscGitStashApply } from "react-icons/vsc";
import { Input } from "../ui/input";
import { FiFilter } from "react-icons/fi";
import ShortFilter from "./ShortFilter";
import { removeDoubleQuotes } from "@/app/helperFuncions";

const CollapsibleFilter = ({
  category,
  items,
  searchQuery,
  selectedFilters,
  handleSearchChange,
  handleCheckboxChange,
  isOpen,
  onOpen,
}) => {
  const [filteredItems, setFilteredItems] = useState([]);
  const contentRef = useRef(null);

  // Update the filteredItems when items prop changes
  useEffect(() => {
    setFilteredItems(items);
  }, [items]);

  const handleSearchInputChange = (event) => {
    const query = event.target.value.toLowerCase();
    setFilteredItems(
      items.filter((item) => item.name.toLowerCase().includes(query))
    );
    handleSearchChange(category, event);
  };

  return (
    <div className="mb-2 border overflow-hidden bg-white rounded-lg">
      <div
        className="flex justify-between items-center px-2 pr-4 py-1 bg-gray-100 md:bg-white cursor-pointer"
        // onClick={() => onOpen(category)}
      >
        <h2 className="text-md capitalize font-semibold">
          {
            category.includes("filter") // Check if the category contains "filter"
              ? category
                  .replace(/filter/gi, "") // Remove "filter" (case-insensitive)
                  .replace(/_/g, " ") // Replace underscores with spaces
              : category.replace(/_/g, " ") // If "filter" is not present, just replace underscores
          }
        </h2>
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
            {filteredItems.map((item, index) => (
              <div
                key={index}
                // onClick={() => handleCheckboxChange(category, item.id)}
                className="flex justify-between items-center gap-2 px-1 pb-[2px] hover:bg-blue-100"
              >
                <input
                  type="checkbox"
                  id={`${category}-${index}`}
                  className="size-4 cursor-pointer"
                  checked={selectedFilters[category] === item.id} // Check if the category has this item.id
                  onChange={() => handleCheckboxChange(category, item.id)} // Handle single click
                  // onDoubleClick={(e) =>
                  //   handleCheckboxChange(category, e.target.value)
                  // } // Handle double click
                  value={selectedFilters[category] === item.id ? "" : item.id} // Toggle value for double click
                />
                <label
                  onClick={() => handleCheckboxChange(category, item.id)}
                  htmlFor={`${category}-${index}`}
                  className="flex justify-between text-sm w-full pt-[2px] cursor-pointer"
                >
                  <span>
                    {removeDoubleQuotes(item.name)}
                    {category === "duration" && " years"}
                  </span>
                  <span className="text-gray-500">{item.count}</span>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MajorFilter = ({ filterPageName, searchParams = {} }) => {
  const {
    loadCollegeFilterData,
    filterData = {}, // Ensure filterData is always an object
    isFilterOpen,
    setFilterOpen,
    setCollegeFilter,
    setCollegeData,
    colleges,
    setIsFilterChange,

    setSelectedFilters,
    collegeSelectedFilters,
    loadCourseFilterData,
    toggleEmptyFiltersData,
  } = useAppStore();

  const [selectedFilters, setSelectedFiltersComponent] = useState({});
  const [searchQueries, setSearchQueries] = useState({});
  const [openCategory, setOpenCategory] = useState("stream"); // Default open category

  // Load filter data once when the component mounts
  useEffect(() => {
    if (!filterData || Object.keys(filterData).length === 0) {
      if (filterPageName === "college") {
        loadCollegeFilterData([
          "tbl_stream",
          "tbl_course",
          "tbl_state",
          "tbl_city",
        ]);
      }
      if (filterPageName === "course") {
        console.log("starFetching");
        loadCourseFilterData();
        console.log("end fetching");
      }
    }
  }, [filterData]);

  useEffect(() => {
    setIsFilterChange(true);
    setSelectedFilters(selectedFilters);
  }, [selectedFilters]);

  useEffect(() => {
    toggleEmptyFiltersData();
    setSelectedFilters({});
  }, [filterPageName]);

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
    // setFilterOpen(false);
  };
  const handleFilterClose = () => {
    setFilterOpen(false);
  };

  useEffect(() => {
    if (filterPageName === "college") {
      const courseId = searchParams["course_id"] || "";
      const streamId = searchParams["stream_id"] || "";
      const stateId = searchParams["state_id"] || "";
      const cityId = searchParams["city_id"] || "";

      setSelectedFiltersComponent((prev) => ({
        ...prev,
        course: courseId,
        stream: streamId,
        state: stateId,
        city: cityId,
      }));

      if (courseId || streamId || stateId || cityId) setIsFilterChange(true);

    }
    if (filterPageName === "course") {
      const degreeId = searchParams["degree_id"] || "";
      const streamId = searchParams["stream_id"] || "";
      const stateId = searchParams["duration_id"] || "";
      // const cityId = searchParams["city_id"] || "";

      setSelectedFiltersComponent((prev) => ({
        ...prev,
        degree: degreeId,
        stream: streamId,
        duration: stateId,
      }));
      if (degreeId || streamId || stateId) setIsFilterChange(true);

    }
  }, [searchParams]);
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
        {Object.keys(selectedFilters).length !== 0 && (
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
        {Object.entries(filterData).map(([category, items]) => (
          <CollapsibleFilter
            key={category}
            category={category}
            items={items}
            searchQuery={searchQueries[category] || ""}
            selectedFilters={selectedFilters}
            handleSearchChange={handleSearchChange}
            handleCheckboxChange={handleCheckboxChange}
            isOpen={true} // Always open for now, update logic if needed
            onOpen={handleOpen}
          />
        ))}
      </div>
    </div>
  );
};

export default MajorFilter;
