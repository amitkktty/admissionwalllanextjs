"use client";

import { formatDateTime, formatString } from "@/app/helperFuncions";
import { Button } from "@/components/ui/button";
import { BookOpen, CalendarDays, FileText, PenTool } from "lucide-react";
import Link from "next/link";

const ExamListingCard = ({ object, gridMode = false }) => {

  return (
    <div className = {`w-full bg-white rounded-lg`}>
      {/* <Badge className="mt-2 bg-[var(--active-color)] hover:bg-[var(--active-color)] mx-2 rounded-full text-[10px] px-2 float-end">
        {object.isOnline ? "Online" : "Offline"}
      </Badge> */}
      <div className="p-2 flex gap-3 pb-3">
        <img
          loading="lazy"
          src="/college-section/college logo.png"
          alt=""
          className=" size-10 rounded-lg"
        />
        <div className="mt-1">
          <Link
            href={`/exams/${object.slug}`}
            className=" font-semibold hover:underline"
          >
            {object.name}
            {` [${object.shortName}]`}
          </Link>
          <p className="text-sm line-clamp-3 mt-1 text-[var(--muted-color)] ">
            {object.shortDesc}
          </p>
        </div>
      </div>

      <div className="text-sm px-2 md:px-0 flex justify-center gap-1 pb-3">
        {!gridMode && <div className=" hidden md:block  size-16"></div>}
        <div>
          <div className="space-y-2 font-semibold">
            <div className="flex items-center space-x-2">
              <CalendarDays className="h-5 w-5 " />
              <span>
                Important Date:{" "}
                <span className="text-[var(--active-color)]">
                  {formatDateTime(object.important_date) || "Coming Soon"}
                </span>
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 " />
              <span>
                Application Date:{" "}
                <span className="text-[var(--active-color)]">
                  {formatDateTime(object.application_date) || "Coming Soon"}
                </span>
              </span>
            </div>
          </div>
          <div
            className={`grid ${
              gridMode ? "md:grid-cols-2" : "md:grid-cols-4 lg:grid-cols-5"
            } gap-2 w-full grid-cols-2 mt-5`}
          >
            <Link
              href={`/exams/${object.slug}`}
            >
              <Button className="w-full hover:text-white bg-transparent  text-black border  hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs">
                <FileText className="md:size-4 size-2" />
                Application Process
              </Button>
            </Link>
            <Link
              href={`/exams/${object.slug}?active=ExamPattern`}
            >
              <Button
                variant="outline"
                className="w-full hover:text-white bg-transparent  text-black border  hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs"
              >
                <BookOpen className=" md:size-4 size-2" />
                Exam Pattern
              </Button>
            </Link>
            <Link
              href={`/exams/${object.slug}?active=PreviousYearPapers`}
            >
              <Button
                variant="outline"
                className="w-full hover:text-white bg-transparent  text-black border  hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs"
              >
                <PenTool className=" md:size-4 size-2" />
                Previous Year Papers
              </Button>
            </Link>

            <Link
              href={`/exams/${object.slug}`}
            >
              <Button
                variant="default"
                className="w-full bg-[var(--active-color)] hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs"
              >
                Explore
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamListingCard;
