import { formatString } from "@/app/helperFuncions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle
} from "@/components/ui/card";
import { Book, ChevronRight, MapPin, School, Users } from "lucide-react";
import Link from "next/link";

const UniversityListingCard = ({
  id,
  name,
  location,
  established,
  collegesCount,
  totalCourses,
  popularCourses,
}) => {
  return (
    <Card className="w-full p-0">
      <div className="p-3 flex items-center gap-3 pt-2">
        <img loading="lazy" src="/college-section/college logo.png" alt="" className=" size-12 rounded-lg" />
        <div>
          <CardTitle className="text-lg font-bold">{name}</CardTitle>
          <CardDescription className="flex gap-2 text-sm items-center">
            <div className="flex items-center gap-1">
              <MapPin className="size-4" /> {location}
            </div>{" "}
            • Est. {established}
          </CardDescription>
        </div>
      </div>
      <CardContent className="px-3">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <School className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-semibold">
              {collegesCount} Colleges
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Book className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-semibold">
              {totalCourses} Courses
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-2">Popular Courses</h3>
          <ul className="space-y-1">
            {popularCourses.map((course, index) => (
              <li
                key={index}
                className="flex justify-between items-center text-sm"
              >
                <span>{course.name}</span>
                <Badge variant="secondary" className="text-xs">
                  <Users className="h-3 w-3 mr-1" />
                  {course.students}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter className="p-3">
        <Link href={`/universities/${id+'-'+formatString(name)}`} className="w-full text-white flex items-center font-semibold rounded-md py-2 justify-center text-sm bg-[var(--active-color)] hover:bg-[var(--active-color)] hover:shadow-md hover:shadow-[var(--active-color)]">
          Explore University
          <ChevronRight className="h-4 w-4 ml-2" />
        
        </Link>
      </CardFooter>
    </Card>
  );
};

export default UniversityListingCard;
