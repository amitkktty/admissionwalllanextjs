import { getRequest } from "@/app/helperFuncions";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { FaRegPenToSquare } from "react-icons/fa6";
import TrendingExamsDataFilled from "./ui/ForServerSideRenderComponent/TrendingExamsDataFilled";

const TrendingExams = async () => {
  const topExams = await getRequest("/exam/trending");

  return (
    <>
      <div className="flex gap-3 md:items-center ">
        <FaRegPenToSquare className="text-5xl text-[var(--active-color)]" />
        <div>
          <h3 className="text-lg text-[var(--active-color)] font-bold">
            Trending Exams
          </h3>
          <p className="text-[var(--muted-color)] leading-4 text-[14px]">
            Explore the top exams offered by reputable institutions across India
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        <TrendingExamsDataFilled topExams={topExams.examList || topExams} />
        <Link
          href={"/courses"}
          className="py-1 flex bg-white justify-between items-center h-8 text-nowrap hover:bg-[var(--active-color)] hover:text-white px-4 text-[var(--active-color)] font-semibold rounded-full text-sm border border-[var(--active-color)] transition-all duration-300 ease-linear   bg-[var(--lighter-bg-color)]"
        >
          View More <ChevronRight className="h-4 font-extrabold" />
        </Link>
      </div>
    </>
  );
};

export default TrendingExams;
