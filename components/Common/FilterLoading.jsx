import React from "react";

const FilterLoading = () => {
  return (
    <div className="grid gap-3">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className=" bg-white rounded-lg p-2">
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="flex items-center gap-2 animate-pulse">
                <div className="w-4 h-4 bg-gray-300 rounded-sm" />
                <div className="flex-1 h-4 bg-gray-200 rounded-md" />
                <div className="w-6 h-4 bg-gray-200 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FilterLoading;
