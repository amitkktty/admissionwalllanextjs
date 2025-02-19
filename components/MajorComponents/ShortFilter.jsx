"use client";
import { BiSortAlt2 } from "react-icons/bi";
import { CiSliderHorizontal } from "react-icons/ci";
import { BiSliderAlt } from "react-icons/bi";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/shortSelect";
import { useState } from "react";
import useAppStore from "@/Store/useAppStore";
const ShortFilter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");

  const handleSelectChange = (value) => {
    setSelectedValue(value);
    setIsOpen(false); // Close the dropdown after selection
  };

  const filterArray = [
    'Relevence',
    'Price (Low to High)',
    'Price (High to Low)',
    'Top Rated',
  ]
  const {setFilterOpen} = useAppStore();
  return (
    <div className="w-full flex md:w-fit md:border md:h-[2.6rem] bg-white rounded-md items-center  ">
      <div className="hover:bg-slate-100   w-full">
        <Select
          open={isOpen}
          onOpenChange={(open) => setIsOpen(open)}
          value={selectedValue}
          onValueChange={handleSelectChange}
        >
          <SelectTrigger className="w-full flex justify-center">
            <button className="flex  capitalize items-center gap-1 font-semibold">
              <span>{selectedValue === ''? 'Short by':selectedValue}</span> {
                selectedValue === '' && <BiSortAlt2 className="h-4 w-4" />
              }
            </button>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {
                filterArray.map((item, index) => (
                  <SelectItem key={index} value={item}>
                    {item}
                  </SelectItem>
                ))
              }
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <span className="md:hidden">|</span>
      <div className="hover:bg-slate-100 md:hidden flex justify-center w-full">
        <button onClick={()=>setFilterOpen(true)} className="flex items-center h-full py-2 gap-1 font-semibold">
          <span>Filter</span> <BiSliderAlt className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default ShortFilter;
