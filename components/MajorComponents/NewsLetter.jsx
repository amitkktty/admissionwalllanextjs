"use client";
import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
const NewsLetter = () => {
  const courseNames = [
    "MBA",
    "M.Tech",
    "MCA",
    "MA in English",
    "M.Sc in Physics",
    "Master of Public Health (MPH)",
    "M.Des (Master of Design)",
    "LLM (Master of Laws)",
    "M.Ed (Master of Education)",
    "Master of Fine Arts (MFA)",
    "MBA",
    "M.Tech",
    "MCA",
    "MA in English",
    "M.Sc in Physics",
    "Master of Public Health (MPH)",
    "M.Des (Master of Design)",
    "LLM (Master of Laws)",
    "M.Ed (Master of Education)",
    "Master of Fine Arts (MFA)",
  ];
  const [selectedCourse, setSelectedCourse] = useState("");
  const handleSelect = (e) => {
    setSelectedCourse(e.target.value);
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <h2 className="text-2xl font-raleway text-white font-bold mb-2">
          Subscribe to our Newsletter
        </h2>
        <p className="text-center text-[white] font-raleway font-semibold text-sm mb-5">
          Subscribe to our newsletter to get the latest updates on our courses
          and events
        </p>
      </div>
      <div className="flex justify-between items-center flex-col md:flex-row gap-4">
        <div className="px-2 !w-full grid items-center gap-1.5">
          <p htmlFor="email" className="text-white font-raleway text-sm font-semibold">Email</p>
          <Input
            type="email"
            id="email"
            placeholder="Enter your Email"
            className="py-5  focus:bg-white valid:bg-white "
          />
        </div>
        <div className="px-2 !w-full grid items-center gap-1.5">
          <p htmlFor="email" className="text-white font-raleway text-sm font-semibold">Number</p>
          <Input
            type="number"
            id="number"
            placeholder="Enter your Number"
            className="py-5 focus:bg-white valid:bg-white"
          />
        </div>
        <div className="px-2 !w-full grid items-center gap-1.5">
          <p htmlFor="course" className="text-white font-raleway text-sm font-semibold">Course</p>
          
          <select name="course"
          className="py-[10px] px-2 rounded-lg "
            onChange={handleSelect}
            value={selectedCourse} >
            <option value="" disabled>Select a Course</option>
            {courseNames.map((course, index) => (
              <option key={index} value={course}>
                {course}
              </option>
            ))}
          </select>
          {/* <Select
            onChange={handleSelect}
            value={selectedCourse}
            id="course"
            className="py-5 h-10 placeholder:text-white "
          >
            
            <SelectContent>
              {courseNames.map((course, index) => (
                <SelectItem key={index} value={course} className= 'focus:bg-[var(--active-color)] focus:text-white'>
                  {course}
                </SelectItem>
              ))}
            </SelectContent>
          </Select> */}
        </div>
        <button className=" uppercase h-11 bg-white  px-7 text-[var(--active-color)] rounded-lg font-raleway font-semibold text-sm  border-[1px] shadow-lg hover:shadow-white border-white hover:border-[var(--active-color)] outline-white transition-all duration-200 ease-in mt-6" style={{outline:'2px solid white'}} >
          subscribe
        </button>
      </div>
    </>
  );
};

export default NewsLetter;
