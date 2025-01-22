"use client";
import { FaRegPenToSquare } from "react-icons/fa6";
import SmButton from "./SmButton";
import { ChevronRight } from "lucide-react";
import useAppStore from "@/Store/useAppStore";
import { useRouter } from "next/navigation";
import Link from "next/link";

const TrendingExams = ({ object }) => {
  const router = useRouter();
  // const { topCourses } = useAppStore();

  const testId = "001";
  function removeDoubleQuotes(input) {
    if (!input) return "";
    const strInput = String(input);
    if (strInput.includes('"')) return strInput.replace(/"/g, "");
    return strInput;
  }

  const handleNavigate = (url) => {
    if (url) {
      router.push(`exam_details/${url}`);
    }
  };
  return (
    <>
      <div className="flex gap-3 justify-center md:items-center ">
        <FaRegPenToSquare className="text-5xl text-[var(--active-color)]" />
        <div>
          <h3 className="text-lg text-[var(--active-color)] font-bold">
            Trending Exams
          </h3>
          <p className="text-[var(--muted-color)] leading-4 text-[14px]">
            Explore the top 10 B.Tech courses offered by reputable institutions
            across India
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1 md:gap-2 mt-3">
        {object.map((exam, index) => (
          <SmButton
            key={index}
            onClickC={handleNavigate}
            id={testId}
            isMerge={true}
            object={exam}
          />
        ))}
        <Link
          href={"/exams"}
          className="py-1 flex justify-between items-center h-8 text-nowrap hover:bg-[var(--active-color)] hover:text-white px-4 text-[var(--active-color)] font-semibold rounded-full text-sm border border-[var(--active-color)] transition-all duration-300 ease-linear   bg-[var(--lighter-bg-color)]"
        >
          View More <ChevronRight className="h-4 font-extrabold" />
        </Link>
      </div>
    </>
  );
};

export default TrendingExams;
