"use client";
import dynamic from "next/dynamic";

// Static imports — lightweight, no SSR issues
import { removeDoubleQuotes } from "@/app/helperFuncions";
import { useRouter } from "next/navigation";

// Dynamic import for custom components (if potentially heavy or animated)
const SmButton = dynamic(() => import("@/components/SmButton"));
const TrendingCourseFilled = ({ topCourses }) => {
  const router = useRouter();

  const handleNavigate = (url) => {
    if (url) {
      router.push(`courses/${url}`);
    }
  };
  return (
    <>
      {topCourses.map((course, index) => (
        <SmButton
          key={index}
          onClickC={handleNavigate}
          id={course.id}
          isMerge={true}
          slug={course.slug}
          object={
            (course.shortName && removeDoubleQuotes(course.shortName)) ||
            removeDoubleQuotes(course.name)
          }
        />
      ))}
    </>
  );
};

export default TrendingCourseFilled;
