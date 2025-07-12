"use client";

import { formatString } from "@/app/helperFuncions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardTitle } from "@/components/ui/card";
import { BookOpen, CalendarDays, FileText, PenTool } from "lucide-react";
import Link from "next/link";

const ExamListingCard = ({ object, gridMode = false }) => {
  console.log("objectE", object);
  return (
    <div className="w-full bg-white rounded-lg">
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
            href={`/exams/${object.id + "-" + formatString(object.exam_name)}`}
            className=" font-semibold hover:underline"
          >
            {object.exam_name}
            {` [${object.short_name}]`}
          </Link>
          <p className="text-sm line-clamp-3 mt-1 text-[var(--muted-color)] ">
            {object.short_description}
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
                Exam Date:{" "}
                <span className="text-[var(--active-color)]">
                  {object.examDate || "Coming Soon"}
                </span>
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 " />
              <span>
                Application Date:{" "}
                <span className="text-[var(--active-color)]">
                  {object.applicationDate || "Coming Soon"}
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
              href={`/exams/${object.id + "-" + formatString(object.exam_name)}`}
            >
              <Button className="w-full hover:text-white bg-transparent  text-black border  hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs">
                <FileText className="md:size-4 size-2" />
                Application Process
              </Button>
            </Link>
            <Link
              href={`/exams/${
                object.id + "-" + formatString(object.exam_name)
              }?active=ExamPattern`}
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
              href={`/exams/${
                object.id + "-" + formatString(object.exam_name)
              }?active=PreviousYearPapers`}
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
              href={`/exams/${object.id + "-" + formatString(object.exam_name)}`}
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
