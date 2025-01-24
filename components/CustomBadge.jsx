import React from "react";

const CustomBadge = ({object}) => {
  return (
    <div className="relative text-xs">
      {object.name + " {" + object.value + "}"}
      {/* <p className=" absolute -top-2 -right-2 rounded-full bg-[var(--badge-bg-color)] w-[30px] h-[14px]  text-center  font-sans font-semibold px-3  ">
        <span className="w-full h-full text-[12px] flex items-center justify-center">{object.value}</span>
      </p> */}
    </div>
  );
};

export default CustomBadge;
