"use client";

import CollegeApplyCard from "@/components/CollegeApplyCard";
import CustomLoading from "@/components/CustomLoading";
import NoResultFound from "@/components/NoResultFound";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";
import { useEffect } from "react";

const ApplyCollegeSection = () => {
  return null;

  // useEffect(() => {
  //   if (topColleges.length === 0) {
  //     fetchTopColleges();
  //   }
  // }, []);
  // if (isLoading) return <CustomLoading />;
  // if (!topColleges && !isLoading) return <NoResultFound />;
  return (
    <>
      <h2 data-aos="fade-right" className="text-xl mb-5   font-bold">
        Popular Colleges
      </h2>

      <div className="grid md:grid-cols-3  gap-5">
        {topColleges &&
          topColleges
            .slice(0, 9)
            .map((college, index) => (
              <CollegeApplyCard key={index} object={college} />
            ))}
      </div>
      <div className=" flex justify-center my-5">
        <Link
          href={"/colleges"}
          className="py-2 px-3  whitespace-nowrap text-xs  border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-raleway font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize "
        >
          View All Colleges
        </Link>
      </div>
    </>
  );
};

export default ApplyCollegeSection;
