"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { AiOutlineClear } from "react-icons/ai";
import { VscGitStashApply } from "react-icons/vsc";
import { Input } from "../ui/input";
import ShortFilter from "./ShortFilter";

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

  // Update the useEffect to always set filteredItems when items prop changes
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
    <div className="mb-2 border rounded-lg">
      <div
        className="flex justify-between items-center px-4 py-2 bg-gray-100 cursor-pointer"
        onClick={() => onOpen(category)}
      >
        <h2 className="text-md font-semibold uppercase">{category}</h2>
        <button>{isOpen ? "−" : "+"}</button>
      </div>

      <div
        ref={contentRef}
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${isOpen ? " !h-full max-h-[500px]" : "max-h-0"}`}
        style={{
          maxHeight: isOpen ? contentRef.current?.scrollHeight : 0,
        }}
      >
        <div className="px-4 py-2">
          <Input
            type="search"
            placeholder={`Search ${category}...`}
            value={searchQuery}
            onChange={handleSearchInputChange}
            className="mb-2 w-full"
          />
          <div className="max-h-[200px] overflow-y-auto">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center gap-2 py-1 px-2 hover:bg-blue-100"
              >
                <input
                  type="checkbox"
                  id={`${category}-${index}`}
                  className="h-5 w-5 cursor-pointer"
                  checked={selectedFilters.includes(item.name)}
                  onChange={() => handleCheckboxChange(category, item.name)}
                />
                <label
                  htmlFor={`${category}-${index}`}
                  className="flex justify-between w-full cursor-pointer"
                >
                  <span>{item.name}</span>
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


const MajorFilter = ({ filterArray }) => {
  const { loadFilterData, filterData, isFilterOpen, setFilterOpen, setCollegeFilter } = useAppStore();

  const [selectedFilters, setSelectedFilters] = useState({});
  const [searchQueries, setSearchQueries] = useState({});
  const [openCategory, setOpenCategory] = useState('stream'); // Default to no open category initially
   
  // Fetch data for all tables in a single API call
  useEffect(() => {

    if (typeof filterData == 'undefined' || filterData.length == 0) {
      
      const tables = ["tbl_stream", "tbl_state"];
      loadFilterData(tables); // Assuming loadFilterData can handle an array of table names
    }
  }, []);


  // Update selectedFilters in the store when changes are made
  useEffect(() => {
    if (filterArray === "college") {
      setCollegeFilter(selectedFilters);
    }
  }, [selectedFilters]);


  useEffect(() => {
    console.log('selectedFilters', selectedFilters);
    console.log('searchQueries', searchQueries);
  }, [selectedFilters, searchQueries]);

  const handleCheckboxChange = (category, itemName) => {
    setSelectedFilters((prev) => {
      const isSelected = prev[category]?.includes(itemName);
      const updatedCategory = isSelected
        ? prev[category].filter((name) => name !== itemName)
        : [...(prev[category] || []), itemName];

      return { ...prev, [category]: updatedCategory };
    });
  };

  const handleSearchChange = (category, event) => {
    setSearchQueries((prev) => ({
      ...prev,
      [category]: event.target.value,
    }));
  };

  const handleOpen = (category) => {
    setOpenCategory((prevCategory) => (prevCategory === category ? null : category)); // Toggle the open state
  };

  const handleFilterClose = () => {
    setFilterOpen(false);
    setSelectedFilters({});
    setSearchQueries({});
    setOpenCategory(null);
  };

  return (
    <div
      className={`fixed ${
        isFilterOpen ? "max-h-[90dvh] md:h-full mb-8 overflow-y-auto md:overflow-hidden" : "hidden"
      } md:block md:static top-0 z-[11111] md:z-0 bg-white left-0 px-2 md:px-0 md:pt-0 pt-5 w-full h-full`}
    >
      <div className="flex justify-between fixed md:static w-full left-0 px-2 md:px-0 z-10 bottom-0 gap-2 bg-white md:mb-2">
        <div className="w-1/2 hidden md:block border rounded-lg">
          <ShortFilter />
        </div>
        <button
          onClick={handleFilterClose}
          className="flex md:hidden py-4 border bg-red-600 hover:bg-red-700 text-white my-2 w-full justify-center rounded-lg items-center gap-2"
        >
          Close
        </button>
        {Object.keys(selectedFilters).length !== 0 && (
          <button
            onClick={() => setSelectedFilters({})}
            className="flex md:w-1/2 md:hover:underline py-4 md:py-2 border bg-slate-200 my-2 md:my-0 hover:bg-slate-100 w-full justify-center rounded-lg items-center gap-2 text-[var(--active-color)]"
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

      {filterData && Object.entries(filterData).map(([category, items]) => (
        <CollapsibleFilter
          key={category}
          category={category}
          items={items}
          searchQuery={searchQueries[category] || ""}
          selectedFilters={selectedFilters[category] || []}
          handleSearchChange={handleSearchChange}
          handleCheckboxChange={handleCheckboxChange}
          isOpen={openCategory === category}
          onOpen={handleOpen}
        />
      ))}

    </div>
  );
};


export default MajorFilter;