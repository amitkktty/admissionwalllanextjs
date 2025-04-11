"use client";
import { toast } from "@/hooks/use-toast";
import comPareStore from "@/Store/compareStore";
import { useEffect } from "react";
import { CiEdit } from "react-icons/ci";
import { FaBuildingColumns, FaPlus } from "react-icons/fa6";
import { MdClose, MdEdit } from "react-icons/md";
import { PiGraduationCapBold } from "react-icons/pi";

const CompareCollegeCard = ({ object }) => {
  const { addCollege, removeCollege, message } = comPareStore();

  const handleClick = () => {
    addCollege({
      collegeId: "CLG007",
      collegeName: "Massachusetts Institute of Technology",
      courseId: "CRS305",
      courseName: "Mechanical Engineering",
      image:
        "https://images.pexels.com/photos/31085769/pexels-photo-31085769/free-photo-of-modern-campus-building-at-university-of-miami.jpeg?auto=compress&cs=tinysrgb&w=600",
    });
  };

  useEffect(() => {
    if (message) {
      toast({
        variant: message.type,
        duration: 2000,
        title: message.text,
        // action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  }, [message]);
  return (
    <div className=" group mt-2 min-w-[250px] min-h-[200px] relative whitespace-nowrap bg-white p-2 rounded-md">
      {object ? (
        <>
          <span
            onClick={() => removeCollege(object.collegeId)}
            className=" cursor-pointer hover:bg-red-600 hover:text-white transition-all ease-in-out duration-200 absolute z-10 rounded-full border-2 border-red-600 -top-2 -right-1 font-semibold text-red-600 bg-white p-[1px]"
          >
            <MdClose />
          </span>
          <div className=" relative">
            <img
              src={object.image}
              alt={object.collegeName}
              className="w-full h-[150px] object-cover rounded-md  md:group-hover:opacity-75 transition duration-300 ease-in-out"
            />

            <span className=" z-20 absolute bottom-1 left-1 flex cursor-pointer gap-1 w-fit items-center ml-auto text-xs bg-[var(--dark-green-color)] text-white py-[2px] px-1 rounded-sm">
              <MdEdit />
              Edit
            </span>
          </div>
          <h2 className=" mt-2 flex gap-2 text-sm">
            <FaBuildingColumns className=" text-[var(--active-color)]" />{" "}
            <span className=" font-[600]">{object.collegeName}</span>
          </h2>
          <h3 className=" flex items-center text-sm gap-2">
            <PiGraduationCapBold className=" text-[var(--active-color)]" />{" "}
            <span className="">{object.courseName}</span>
          </h3>
        </>
      ) : (
        <>
          <div
            onClick={handleClick}
            className=" cursor-pointer size-full flex items-center justify-center"
          >
            <span className=" bg-[var(--active-color)] text-white text-xl rounded-full p-3 border-4 border-[var(--green-color)]">
              <FaPlus />
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default CompareCollegeCard;
