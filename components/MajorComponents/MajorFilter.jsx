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

  useEffect(() => {
    if (isOpen && filteredItems.length === 0) {
      setFilteredItems(items);
    }
  }, [isOpen, items, filteredItems.length]);

  const handleSearchInputChange = (event) => {
    const query = event.target.value.toLowerCase();
    setFilteredItems(
      items.filter((item) => item.name.toLowerCase().includes(query))
    );
    handleSearchChange(category, event);
  };

  return (
    <div className=" mb-2 border rounded-lg">
      <div
        className="flex justify-between items-center px-4 py-2 bg-gray-100 cursor-pointer"
        onClick={() => onOpen(category)}
      >
        <h2 className="text-md font-semibold uppercase">{category}</h2>
        <button>{isOpen ? "−" : "+"}</button>
      </div>

      <div
        ref={contentRef}
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
          isOpen ? " !h-full max-h-[500px]" : "max-h-0"
        }`}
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

const MajorFilter = ({filterArray}) => {
  const filterDetails = {
    stream: [
      { name: "Engineering", count: 120 },
      { name: "Medicine", count: 80 },
      { name: "Arts", count: 50 },
      { name: "Science", count: 100 },
      { name: "Law", count: 30 },
      { name: "Commerce", count: 200 },
      { name: "Education", count: 60 },
      { name: "Pharmacy", count: 70 },
      { name: "Design", count: 90 },
      { name: "Management", count: 250 },
      { name: "Agriculture", count: 40 },
      { name: "Journalism", count: 45 },
      { name: "Fine Arts", count: 110 },
      { name: "Hospitality", count: 130 },
      { name: "Architecture", count: 150 },
      { name: "Fashion", count: 80 },
      { name: "Sports Science", count: 25 },
      { name: "Environmental Science", count: 60 },
      { name: "Music", count: 40 },
      { name: "Aerospace Engineering", count: 55 },
    ],
    state: [
      { name: "California", count: 300 },
      { name: "Texas", count: 200 },
      { name: "New York", count: 150 },
      { name: "Florida", count: 180 },
      { name: "Illinois", count: 130 },
      { name: "Pennsylvania", count: 110 },
      { name: "Ohio", count: 90 },
      { name: "Georgia", count: 250 },
      { name: "North Carolina", count: 200 },
      { name: "Michigan", count: 160 },
      { name: "New Jersey", count: 140 },
      { name: "Virginia", count: 220 },
      { name: "Washington", count: 170 },
      { name: "Arizona", count: 100 },
      { name: "Massachusetts", count: 90 },
      { name: "Tennessee", count: 180 },
      { name: "Indiana", count: 110 },
      { name: "Missouri", count: 85 },
      { name: "Wisconsin", count: 125 },
      { name: "Colorado", count: 150 },
    ],
    city: [
      { name: "Los Angeles", count: 100 },
      { name: "Houston", count: 80 },
      { name: "San Francisco", count: 70 },
      { name: "New York City", count: 250 },
      { name: "Chicago", count: 150 },
      { name: "Dallas", count: 200 },
      { name: "Miami", count: 90 },
      { name: "San Diego", count: 130 },
      { name: "Austin", count: 110 },
      { name: "Phoenix", count: 160 },
      { name: "Seattle", count: 140 },
      { name: "Washington D.C.", count: 220 },
      { name: "Boston", count: 100 },
      { name: "Atlanta", count: 120 },
      { name: "Denver", count: 135 },
      { name: "Los Angeles", count: 95 },
      { name: "Detroit", count: 80 },
      { name: "San Jose", count: 100 },
      { name: "Portland", count: 90 },
      { name: "Philadelphia", count: 110 },
    ],
    "study mode": [
      { name: "Full-time", count: 400 },
      { name: "Part-time", count: 200 },
      { name: "Online", count: 150 },
      { name: "Evening", count: 100 },
      { name: "Weekend", count: 80 },
      { name: "Hybrid", count: 120 },
      { name: "Distance Learning", count: 90 },
      { name: "In-person", count: 300 },
      { name: "Blended", count: 70 },
      { name: "Modular", count: 60 },
      { name: "Weekend/Online", count: 110 },
      { name: "Self-paced", count: 150 },
      { name: "International", count: 130 },
      { name: "Flexible", count: 95 },
      { name: "Accelerated", count: 140 },
      { name: "Gap Year", count: 20 },
      { name: "Co-op", count: 160 },
      { name: "Semester Abroad", count: 30 },
      { name: "Dual Degree", count: 50 },
      { name: "Advanced Studies", count: 60 },
    ],
    specialization: [
      { name: "Computer Science", count: 120 },
      { name: "Mechanical Engineering", count: 80 },
      { name: "Biotechnology", count: 50 },
      { name: "Electrical Engineering", count: 70 },
      { name: "Civil Engineering", count: 100 },
      { name: "Chemical Engineering", count: 90 },
      { name: "Physics", count: 60 },
      { name: "Mathematics", count: 130 },
      { name: "Environmental Engineering", count: 50 },
      { name: "Data Science", count: 200 },
      { name: "AI & ML", count: 150 },
      { name: "Robotics", count: 80 },
      { name: "Cloud Computing", count: 110 },
      { name: "Cybersecurity", count: 140 },
      { name: "Economics", count: 70 },
      { name: "Finance", count: 180 },
      { name: "Pharmacology", count: 60 },
      { name: "Design Engineering", count: 50 },
      { name: "Genetics", count: 80 },
      { name: "Nanotechnology", count: 55 },
    ],
    "institute type": [
      { name: "Private", count: 200 },
      { name: "Government", count: 150 },
      { name: "Semi-Government", count: 50 },
      { name: "Public", count: 300 },
      { name: "Autonomous", count: 120 },
      { name: "Deemed University", count: 80 },
      { name: "For-profit", count: 100 },
      { name: "Not-for-profit", count: 130 },
      { name: "International", count: 75 },
      { name: "Private/Non-profit", count: 60 },
      { name: "Regional", count: 90 },
      { name: "Local", count: 110 },
      { name: "Online Only", count: 45 },
      { name: "Campus-based", count: 250 },
      { name: "Top-tier", count: 180 },
      { name: "Top-20", count: 200 },
      { name: "Research-focused", count: 150 },
      { name: "Teaching-focused", count: 70 },
      { name: "Specialized", count: 95 },
      { name: "Dual-degree", count: 40 },
    ],
    exams: [
      { name: "JEE", count: 100 },
      { name: "NEET", count: 80 },
      { name: "GATE", count: 60 },
      { name: "CAT", count: 130 },
      { name: "JMET", count: 50 },
      { name: "XAT", count: 70 },
      { name: "MAT", count: 110 },
      { name: "ATMA", count: 40 },
      { name: "SNAP", count: 30 },
      { name: "IBPS", count: 90 },
      { name: "TANCET", count: 100 },
      { name: "GMAT", count: 60 },
      { name: "GRE", count: 80 },
      { name: "LSAT", count: 20 },
      { name: "CLAT", count: 150 },
      { name: "SAT", count: 130 },
      { name: "ACT", count: 60 },
      { name: "AP", count: 50 },
      { name: "MCAT", count: 70 },
      { name: "GRE Subject", count: 30 },
    ],
    "fee range": [
      { name: "0-1 Lakh", count: 50 },
      { name: "1-5 Lakh", count: 120 },
      { name: "5-10 Lakh", count: 70 },
      { name: "10+ Lakh", count: 30 },
      { name: "Below 1 Lakh", count: 200 },
      { name: "1-2 Lakh", count: 180 },
      { name: "2-5 Lakh", count: 220 },
      { name: "5-7 Lakh", count: 150 },
      { name: "7-10 Lakh", count: 130 },
      { name: "10-12 Lakh", count: 100 },
      { name: "12-15 Lakh", count: 90 },
      { name: "15+ Lakh", count: 60 },
      { name: "Under 50k", count: 140 },
      { name: "50k-1 Lakh", count: 110 },
      { name: "1-3 Lakh", count: 250 },
      { name: "3-5 Lakh", count: 100 },
      { name: "5-8 Lakh", count: 80 },
      { name: "8-10 Lakh", count: 50 },
      { name: "Above 10 Lakh", count: 120 },
      { name: "Custom", count: 60 },
    ],
    facilities: [
      { name: "Library", count: 300 },
      { name: "Hostel", count: 250 },
      { name: "Sports Complex", count: 150 },
      { name: "WiFi", count: 200 },
      { name: "Cafeteria", count: 120 },
      { name: "Gym", count: 80 },
      { name: "Parking", count: 180 },
      { name: "Medical Center", count: 140 },
      { name: "Auditorium", count: 60 },
      { name: "Labs", count: 90 },
      { name: "Swimming Pool", count: 110 },
      { name: "Smart Classrooms", count: 130 },
      { name: "Library Access", count: 180 },
      { name: "Research Center", count: 100 },
      { name: "Playground", count: 70 },
      { name: "Wifi Hotspots", count: 90 },
      { name: "E-Learning", count: 120 },
      { name: "Bus Service", count: 150 },
      { name: "Online Courses", count: 200 },
      { name: "Daycare", count: 50 },
    ],
  };

  const [selectedFilters, setSelectedFilters] = useState({});
  const [searchQueries, setSearchQueries] = useState({});
  const [openCategory, setOpenCategory] = useState(Object.keys(filterDetails)[0]); // Default to the first category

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
    setOpenCategory((prevCategory) =>
      prevCategory === category ? null : category
    ); // Toggle the open state
  };

  const {isFilterOpen,setFilterOpen,setCollegeFilter,collegeFilter} = useAppStore();

  const hanfleFilterClose = ()=>{
    setFilterOpen(false)
    setSelectedFilters({});
    setSearchQueries({});
    setOpenCategory(Object.keys(filterDetails)[0]);
  }

useEffect(()=>{
  if (filterArray === 'college') {
    setCollegeFilter(selectedFilters);
  }
  
},[selectedFilters])

  return (
    <div className={`fixed ${isFilterOpen?'max-h-[90dvh] md:h-full mb-8 overflow-y-auto md:overflow-hidden':'hidden'} md:block md:static top-0 z-[11111] md:z-0 bg-white left-0 px-2 md:px-0 md:pt-0 pt-5 w-full h-full`}>
      <div className="flex justify-between fixed md:static w-full left-0 px-2 md:px-0 z-10  bottom-0 gap-2 bg-white md:mb-2">
        <div className="w-1/2 hidden md:block border rounded-lg">
        <ShortFilter/>
        </div>
      <button onClick={hanfleFilterClose} className="flex md:hidden py-4 border bg-red-600 hover:bg-red-700 text-white my-2  w-full justify-center rounded-lg items-center gap-2">Close</button>
       {
        Object.keys(selectedFilters).length !== 0 &&  <button onClick={()=>setSelectedFilters({})} className="flex md:w-1/2 md:hover:underline py-4 md:py-2 border bg-slate-200 my-2 md:my-0 hover:bg-slate-100 w-full justify-center rounded-lg items-center gap-2 text-[var(--active-color)]"><AiOutlineClear/>Clear all</button>
       }
      <button onClick={()=>setFilterOpen(false)} className="flex md:hidden py-4 border bg-[var(--active-color)] text-white my-2  w-full justify-center rounded-lg items-center gap-2 text-[var(--active-color)]"><VscGitStashApply/>Apply all</button>
      </div>
      {Object.entries(filterDetails).map(([category, items]) => (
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
