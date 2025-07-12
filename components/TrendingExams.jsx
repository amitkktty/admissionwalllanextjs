"use client";

import dynamic from "next/dynamic";

// Static imports — lightweight, no SSR issues
import { removeDoubleQuotes } from "@/app/helperFuncions";
import useAppStore from "@/Store/useAppStore";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaRegPenToSquare } from "react-icons/fa6";

// Dynamic import for custom components (if potentially heavy or animated)
const SmButton = dynamic(() => import("./SmButton"));

const TrendingExams = () => {
  const router = useRouter();
  const { topExams } = useAppStore();

  const handleNavigate = (url) => {
    if (url) {
      router.push(`exams/${url}`);
    }
  };

  // useEffect(()=>{
  //   console.log('topExams',topExams)
  // },[topExams])
  // useEffect(()=>{
  //   console.log('topExams1',topExams)
  // },[])

  return (
    <>
      <div className="flex gap-3 md:items-center ">
        <FaRegPenToSquare className="text-5xl text-[var(--active-color)]" />
        <div>
          <h3 className="text-lg text-[var(--active-color)] font-bold">
            Trending Exams
          </h3>
          <p className="text-[var(--muted-color)] leading-4 text-[14px]">
            Explore the top exams offered by reputable institutions
            across India
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-[1px] mt-3">
        {topExams.map((exam, index) => (
          <SmButton
            key={index}
            onClickC={handleNavigate}
            id={exam.id}
            isMerge = {true}
            slug={exam.slug}
            object={
              removeDoubleQuotes(exam.short_name)
            }
          />
        ))}
        <Link href={'/courses'} className="py-1 flex justify-between items-center h-8 text-nowrap hover:bg-[var(--active-color)] hover:text-white px-4 text-[var(--active-color)] font-semibold rounded-full text-sm border border-[var(--active-color)] transition-all duration-300 ease-linear   bg-[var(--lighter-bg-color)]">
          View More <ChevronRight className="h-4 font-extrabold" />
        </Link>
      </div>
    </>
  );
};

export default TrendingExams;
