"use client";

import dynamic from "next/dynamic";

// Static imports — lightweight, no SSR issues
import { removeDoubleQuotes } from "@/app/helperFuncions";
import { useRouter } from "next/navigation";

// Dynamic import for custom components (if potentially heavy or animated)
const SmButton = dynamic(() => import("@/components/SmButton"));

const TrendingExamsDataFilled = ({ topExams }) => {
  const router = useRouter();

  const handleNavigate = (url) => {
    if (url) {
      router.push(`exams/${url}`);
    }
  };

  return (
    <>
      {topExams.map((exam, index) => (
        <SmButton
          key={index}
          onClickC={handleNavigate}
          id={exam.id}
          isMerge={true}
          slug={exam.slug}
          object={removeDoubleQuotes(exam.shortName)}
        />
      ))}
    </>
  );
};

export default TrendingExamsDataFilled;
