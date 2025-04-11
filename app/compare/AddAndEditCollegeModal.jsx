import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import comPareStore from "@/Store/compareStore";

const colleges = [
  { id: "clg-001", name: "Harvard University" },
  { id: "clg-002", name: "Stanford University" },
  { id: "clg-003", name: "Massachusetts Institute of Technology" },
  { id: "clg-004", name: "University of California, Berkeley" },
  { id: "clg-005", name: "Princeton University" },
  { id: "clg-006", name: "Yale University" },
  { id: "clg-007", name: "University of Chicago" },
  { id: "clg-008", name: "Columbia University" },
  { id: "clg-009", name: "California Institute of Technology" },
  { id: "clg-010", name: "University of Oxford" },
];

const courses = [
  { id: "crs-001", name: "Computer Science" },
  { id: "crs-002", name: "Mechanical Engineering" },
  { id: "crs-003", name: "Business Administration" },
  { id: "crs-004", name: "Electrical Engineering" },
  { id: "crs-005", name: "Psychology" },
  { id: "crs-006", name: "Economics" },
  { id: "crs-007", name: "Physics" },
  { id: "crs-008", name: "Mathematics" },
  { id: "crs-009", name: "Law" },
  { id: "crs-010", name: "Medicine" },
];

const AddAndEditCollegeModal = () => {
  const { isModalOpen, setOpenModal } = comPareStore();
  const [collegeInput, setCollegeInput] = React.useState("");
  const [courseInput, setCourseInput] = React.useState("");
  const [showCollegeList, setShowCollegeList] = React.useState(false);
  const [showCourseList, setShowCourseList] = React.useState(false);

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(collegeInput.toLowerCase())
  );
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(courseInput.toLowerCase())
  );

  return (
    <Dialog open={isModalOpen} onOpenChange={setOpenModal}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="text-lg font-semibold">
          Add College to Compare
        </DialogHeader>

        {/* College Input */}
        <div className="relative h-auto mt-2">
          <input
            type="search"
            className="h-10 px-2 focus:outline-none border rounded-md w-full"
            placeholder="Enter College Name"
            value={collegeInput}
            onChange={(e) => {
              setCollegeInput(e.target.value);
              setShowCollegeList(true);
            }}
            onFocus={() => setShowCollegeList(true)}
            onBlur={() => setTimeout(() => setShowCollegeList(false), 100)}
          />
          {showCollegeList && (
            <ul className="absolute z-10 rounded-md overflow-hidden max-h-[300px] overflow-y-auto top-11 left-0 w-full bg-white border shadow-md">
              {filteredColleges.length > 0 ? (
                filteredColleges.map((college) => (
                  <li
                    key={college.id}
                    className="cursor-pointer px-2 md:py-2 hover:bg-slate-100"
                    onClick={() => {
                      setCollegeInput(college.name);
                      setShowCollegeList(false);
                    }}
                  >
                    {college.name}
                  </li>
                ))
              ) : (
                <li className="p-2 text-gray-500">No colleges found.</li>
              )}
            </ul>
          )}
        </div>

        {/* Course Input */}
        <div className="relative h-auto ">
          <input
            type="search"
            className="h-10 px-2 focus:outline-none border rounded-md w-full"
            placeholder="Enter Course Name"
            value={courseInput}
            onChange={(e) => {
              setCourseInput(e.target.value);
              setShowCourseList(true);
            }}
            onFocus={() => setShowCourseList(true)}
            onBlur={() => setTimeout(() => setShowCourseList(false), 100)}
          />
          {showCourseList && (
            <ul className="absolute z-10 rounded-md overflow-hidden max-h-[300px] overflow-y-auto top-11 left-0 w-full bg-white border shadow-md">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <li
                    key={course.id}
                    className="cursor-pointer px-2 md:py-2 hover:bg-slate-100"
                    onClick={() => {
                      setCourseInput(course.name);
                      setShowCourseList(false);
                    }}
                  >
                    {course.name}
                  </li>
                ))
              ) : (
                <li className="p-2 text-gray-500">No courses found.</li>
              )}
            </ul>
          )}
        </div>

        <div className="flex gap-2  justify-end items-center mt-6">
          <button className=" bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-md">
            Cancel
          </button>
          <button className=" bg-[var(--active-color)] hover:bg-blue-950 text-white py-2 px-3 rounded-md">
            Add
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddAndEditCollegeModal;
