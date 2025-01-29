"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { AiOutlineClear } from "react-icons/ai";
import { VscGitStashApply } from "react-icons/vsc";
import { Input } from "../ui/input";
import { FiFilter } from "react-icons/fi";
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
        className="flex justify-between items-center px-2 pr-4 py-1 bg-gray-100 cursor-pointer"
        onClick={() => onOpen(category)}
      >
        <h2 className="text-md capitalize font-semibold">{category}</h2>
        <button>{isOpen ? "−" : "+"}</button>
      </div>

      <div
        ref={contentRef}
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${isOpen ? " !h-full max-h-[400px]" : "max-h-0"}`}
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
                  checked={selectedFilters.includes(item.id)}
                  onChange={() => handleCheckboxChange(category, item.id)}
                />
                <label
                  htmlFor={`${category}-${index}`}
                  className="flex justify-between w-full cursor-pointer"
                >
                  <span className="text-sm">{item.name}</span>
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

// i want to create a state dynamically by category name and store itemId in that state if that category state not created else update into it

const MajorFilter = ({ filterArray }) => {
  const { loadFilterData, filterData, isFilterOpen, setFilterOpen, setCollegeFilter,setCollegeData,colleges } = useAppStore();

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
    const fetchFilteredColleges = async () => {
      try {
        const params = new URLSearchParams();
        console.log(selectedFilters)
        Object.entries(selectedFilters).forEach(([key, value]) => {
          console.log(key, value)
          params.append(`filter[${key}]`, value);
        });
        
        // console.log("params")
        // console.log(params.toString())
  
        const response = await fetch(`https://admissioninnepal.in/api/test-college-by-filter?${params.toString()}`, {
          method: "GET",
          headers: {
            "Content-Type": "x-www-form-urlencoded", // Optional, since GET doesn't typically have a body
            Authorization: "Bearer 12321", // Prefer sending the token as a header
          },
        });
  
        const data = await response.json();
        console.log('prev',colleges)
        setCollegeData(data.data);
        console.log('current',data.data)

      } catch (error) {
        console.error("Error fetching colleges:",error);
      }
    };
  
    fetchFilteredColleges();
  }, [selectedFilters]);
  
  const handleCheckboxChange = (category, itemId) => {
    if (!category || !itemId) return; // Safeguard against invalid inputs
  
    setSelectedFilters((prev) => ({
      ...prev,
      [category]: itemId, // Update the category with the new itemId
    }));
  };
  
  useEffect(() => {
    console.log(selectedFilters)
    
  },[selectedFilters])
  
  // const handleCheckboxChange = (category, itemId) => {

  //   setSelectedFilters((prev) => {
  //     const isSelected = prev[category]?.includes(itemId);
  //     const updatedCategory = isSelected
  //       ? prev[category].filter((name) => name !== itemId)
  //       : [...(prev[category] || []), itemId];

  //     return { ...prev, [category]: updatedCategory };
  //   });
  // };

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
      <div className="flex justify-between  fixed md:static w-full left-0 px-2 md:px-2 z-10 bottom-0 gap-2 bg-white md:mb-2">
        <button
          onClick={handleFilterClose}
          className="flex md:hidden py-4 border bg-red-600 hover:bg-red-700 text-white my-2 w-full justify-center rounded-lg items-center gap-2"
        >
          Close
        </button>
        <p className="font-semibold items-center hidden md:flex gap-1"><FiFilter className=" text-2xl text-[var(--active-color)]" />Filters</p>
        {Object.keys(selectedFilters).length !== 0 && (
          <button
            onClick={() => setSelectedFilters({})}
            className="flex  md:hover:underline py-4 md:py-0 border md:border-none md:text-red-500 md:font-semibold  bg-slate-200 my-2 md:my-0 hover:bg-slate-100 md:bg-transparent md:hover:bg-transparent w-full justify-center md:justify-end rounded-lg items-center gap-2 text-[var(--active-color)]"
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

      {Object.entries(filterData).map(([category, items]) => (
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