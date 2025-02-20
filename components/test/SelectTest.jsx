"use client";

import { useState } from "react";
import Select from "react-select";

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "mango", label: "Mango" },
  { value: "orange", label: "Orange" },
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "mango", label: "Mango" },
  { value: "orange", label: "Orange" },
];

const SelectTest = () => {
  const [selectedOption, setSelectedOption] = useState(null);

  const handleChange = (option) => {
    setSelectedOption(option);
    console.log("Selected:", option);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select with Search</h1>
      <Select
        options={options}
        value={selectedOption}
        onChange={handleChange}
        placeholder="Search & Select..."
        isSearchable
        className="w-64 bg-transparent border-none outline-none  z-[6856823956] "
      />
      {selectedOption && (
        <p className="mt-4">You selected: {selectedOption.label}</p>
      )}
    </div>
  );
};

export default SelectTest;
