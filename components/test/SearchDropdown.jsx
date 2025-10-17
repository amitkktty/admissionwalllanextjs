"use client";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import useAppStore from "@/Store/useAppStore";
import CustomLoading from "../CustomLoading";
import { FaListUl } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";

const SearchDropdown = ({
  page = "",
  isLoading = false,
  isGridMode = false,
  setIsGridMode = () => {},
}) => {
  const { selectedFilters ,setSelectedFilters } = useAppStore();
  const [searchQuery, setSearchQuery] = useState("");

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
    setSelectedFilters({ ...selectedFilters, search: e.target.value });
  };
  useEffect(() => {
    setSearchQuery("");
  }, [page]);

  return (
    <>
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
        <div className="relative flex-1 w-full bg-white rounded-lg">
          <div className="flex items-center border px-3 w-full">
            <Search className="mr-2 h-4 w-4 opacity-50" />
            <input
              value={searchQuery}
              onChange={handleInputChange}
              type="search"
              placeholder={`Search ${page}s...`}
              className="h-10 w-full border-none focus:outline-none bg-transparent py-3 text-sm rounded-md"
            />
          </div>
        </div>
      </div>
      {false && <CustomLoading />}
    </>
  );
};

export default SearchDropdown;
