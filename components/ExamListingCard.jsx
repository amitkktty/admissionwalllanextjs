"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { BookOpen, CalendarDays, FileText, PenTool } from "lucide-react";

const ExamListingCard = ({
  logo,
  subject,
  isOnline,
  examDate,
  applicationDate,
  onApplicationProcess,
  onExamPattern,
  onPreviousYearPaper,
  onApplyNow,
}) => {
  return (
    <Card className="w-full">
      <Badge className="mt-2 bg-[var(--active-color)] hover:bg-[var(--active-color)] mx-2 rounded-full text-[10px] px-2 float-end">
          {isOnline ? "Online" : "Offline"}
        </Badge>
      <div className="p-2 flex gap-3 pb-3">
        
        <img
          src="/college-section/college logo.png"
          alt=""
          className=" size-10 rounded-lg"
        />
        <div className="mt-1">
          <CardTitle>{subject}</CardTitle>
          <p className="text-sm">Lorem ipsum dolor sit amet.</p>
        </div>
      </div>

      <CardContent className="px-2 py-3 text-sm">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <CalendarDays className="h-5 w-5 " />
            <span>Exam Date: {examDate}</span>
          </div>
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 " />
            <span>Application Date: {applicationDate}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col space-y-2 p-2">
        <div className="grid grid-cols-2 gap-2 w-full mt-2">
          <Button
            className="w-full hover:text-white bg-transparent  text-black border hover:border-none hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs"
            onClick={onApplicationProcess}
          >
            <FileText className="md:mr-2 md:size-4 size-2" />
            Application Process
          </Button>
          <Button
            variant="outline"
            className="w-full hover:text-white bg-transparent  text-black border hover:border-none hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs"
            onClick={onExamPattern}
          >
            <BookOpen className="md:mr-2 md:size-4 size-2" />
            Exam Pattern
          </Button>
          <Button
            variant="outline"
            className="w-full hover:text-white bg-transparent  text-black border hover:border-none hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs"
            onClick={onPreviousYearPaper}
          >
            <PenTool className="md:mr-2 md:size-4 size-2" />
            Previous Year Papers
          </Button>
          <Button
            variant="default"
            className="w-full bg-[var(--active-color)] hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)] text-xs"
            onClick={onApplyNow}
          >
            Apply Now
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ExamListingCard;
