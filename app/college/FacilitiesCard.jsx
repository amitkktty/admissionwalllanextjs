import React from "react";

const FacilitiesCard = ({ object }) => {
  return (
    <div className="bg-white hover:scale-95 text-[var(--active-color)] cursor-pointer relative rounded-md overflow-hidden min-w-32 w-full  flex flex-col items-center justify-center aspect-square  transition-all duration-150 ease-in-out">
      <img
        src={"/test/school.png"}
        alt={"fghj"}
        className=" size-[60%] mb-4 object-contain "
      />
      <h3 className="text-sm absolute bottom-2 leading-3 text-center">
        {object}
      </h3>
    </div>
  );
};

export default FacilitiesCard;
