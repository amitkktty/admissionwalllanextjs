"use client";
import { useRef, useState } from "react";
import { FaCalendarAlt, FaUserGraduate } from "react-icons/fa";
import { FaBookOpenReader, FaGraduationCap } from "react-icons/fa6";

const items = ["Item One", "Item Two", "Item Three", "Item Four", "Item Five"];

const ReviewForm = () => {
  const dateInputRef = useRef(null);

  const [formData, setFormData] = useState({
    passingYear: "",
    selectedCollege: "",
    selectedCourse: "",
    selectedDegree: "",
  });

  const handleContainerClick = () => {
    // Directly trigger a click event on the input
    dateInputRef.current.click();
  };

  // Handle input change for all form fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="flex justify-between items-center gap-28">
      <form data-aos='fade-right' onSubmit={handleSubmit} className="w-full">
        <div className="flex flex-col gap-4">
          <div  className="bg-white h-10 pr-2 rounded-md pl-2 flex gap-2 items-center">
            <FaGraduationCap className="text-xl text-[var(--h-bg-color)]" />
            <select
              name="selectedCollege"
              value={formData.selectedCollege}
              onChange={handleInputChange}
              className="max-h-24 flex-1 bg-transparent focus:outline-none border-none outline-none"
            >
              <option value="" disabled>
                Select college
              </option>
              {items.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div  className="bg-white h-10 pr-2 rounded-md pl-2 flex gap-2 items-center">
            <FaBookOpenReader className="text-xl text-[var(--h-bg-color)]" />
            <select
              name="selectedCourse"
              value={formData.selectedCourse}
              onChange={handleInputChange}
              className="max-h-24 flex-1 bg-transparent focus:outline-none border-none outline-none"
            >
              <option value="" disabled>
                Select course
              </option>
              {items.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div  className="bg-white h-10 pr-2 rounded-md pl-2 flex gap-2 items-center">
            <FaUserGraduate className="text-xl text-[var(--h-bg-color)]" />
            <select
              name="selectedDegree"
              value={formData.selectedDegree}
              onChange={handleInputChange}
              className="max-h-24 flex-1 bg-transparent focus:outline-none border-none outline-none"
            >
              <option value="" disabled>
                Select degree
              </option>
              {items.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div  
            className="bg-white rounded-md pl-2 pr-2 flex gap-2 items-center cursor-pointer"
            onClick={handleContainerClick} // This click will trigger the date picker
          >
            <FaCalendarAlt className="text-xl text-[var(--h-bg-color)]" />
            <input
              ref={dateInputRef}
              type="date"
              name="passingYear"
              placeholder="Passing Year"
              value={formData.passingYear}
              onChange={handleInputChange}
              className="bg-transparent py-2 focus:border-none focus:outline-none w-full"
            />
          </div>
        </div>

        <div className="flex justify-center mt-5">
          <button 
            type="submit"
            className="bg-[var(--h-bg-color)] text-white uppercase py-2 px-10 hover:shadow-md hover:shadow-[var(--h-bg-color)] rounded-sm active:scale-95"
          >
            Submit
          </button>
        </div>
      </form>

      <img loading="lazy" data-aos='fade-left' className="h-[300px] hidden md:block object-cover" src="/review/form.png" alt="review-form" />
    </div>
  );
};

export default ReviewForm;
