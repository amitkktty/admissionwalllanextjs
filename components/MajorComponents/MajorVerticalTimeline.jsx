import React from "react";

const MajorVerticalTimeline = ({object}) => {
  return (
    <div className="relative ml-2 md:ml-5 border-l-8 border-gray-300">
      {object.map((step, index) => (
        <div key={index} className="mb-5 vertical-step ml-5">
          {/* Step Count */}
          <span className="absolute -left-5  flex items-center justify-center size-8 bg-[var(--light-color)] text-[var(--active-color)] font-extrabold text-lg rounded-sm">
            {index + 1}
          </span>

          {/* Title */}
          <h3 className="text-md bg-[var(--light-color)] rounded-sm py-1 px-2 font-semibold text-[var(--active-color)]">{step.title}</h3>

          {/* Description */}
          <p className="mt-1 text-sm text-gray-600">{step.description}</p>
        </div>
      ))}
    </div>
  );
};

export default MajorVerticalTimeline;
