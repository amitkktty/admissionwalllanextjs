import { formatString } from "@/app/helperFuncions";
import Link from "next/link";
import React from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import { MdBorderColor } from "react-icons/md";

const SuccessStoryCard = ({ object }) => {
  return (
    <div className=" rounded-md hover:shadow-md overflow-hidden">
      <img loading="lazy"
        src={
          "https://images.unsplash.com/photo-1523287562758-66c7fc58967f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1Y2Nlc3MlMjBzdG9yeSUyMGluZGlhbnxlbnwwfHwwfHx8MA%3D%3D"
        }
        alt={object.name}
        className=" h-[200px] w-full object-fill mix-blend-color-burn "
      />
      <div className="bg-[var(--lighter-bg-color)] p-1 ">
        <p className="text-[var(--active-color)] text-lg">{object.name}</p>
        <p className="text-xs">
          <span>{object.description}</span> <Link href={`/blogs/${object.id+'-'+formatString(object.name)}`} className=" float-end flex items-center gap-1 text-[var(--active-color)] hover:font-semibold hover:underline mr-1 ml-auto cursor-pointer">Read More<FaLongArrowAltRight /></Link>
        </p>
      </div>
    </div>
  );
};

export default SuccessStoryCard;
