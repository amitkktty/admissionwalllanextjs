"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import comPareStore from "@/Store/compareStore";
import { toast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import { removeDoubleQuotes } from "../helperFuncions";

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

const AddAndEditCollegeModal = () => {
  const {
    isModalOpen,
    setOpenModal,
    addCollege,
    currentEditCollege,
    setEditCollege,
    message,
    editCollege,
    compareColleges,
  } = comPareStore();
  const [collegeInput, setCollegeInput] = useState("");
  const [courseInput, setCourseInput] = useState("");
  const [showCollegeList, setShowCollegeList] = useState(false);
  const [showCourseList, setShowCourseList] = useState(false);

  const [collegeData, setCollegeData] = useState([]);

  const [isRedirect, setIsRedirect] = useState(false);

  const [data, setData] = useState({
    collegeId: "",
    collegeName: "",
    image: "",
    courseId: "",
    courseName: "",
    courses: [],
  });

  const filteredCourses = data?.courses?.filter((course) =>
    course?.course_name?.toLowerCase()?.includes(courseInput.toLowerCase())
  );

  const handleSumbit = () => {
    if (!currentEditCollege) {
      addCollege(data);
    } else {
      console.log("// update college data", data);
      editCollege(data);
    }
    setOpenModal(false);
    setCollegeInput("");
    setCourseInput("");
    setShowCollegeList(false);
    setShowCourseList(false);
    setEditCollege(null);
    setIsRedirect(false);
    setData({
      collegeId: "",
      collegeName: "",
      image: "",
      courseId: "",
      courseName: "",
      courses: [],
    });
  };

  const handleCancel = () => {
    setOpenModal(false);
    setCollegeInput("");
    setCourseInput("");
    setShowCollegeList(false);
    setShowCourseList(false);
    setEditCollege(null);
    setIsRedirect(false);
    setData({
      collegeId: "",
      collegeName: "",
      image: "",
      courseId: "",
      courseName: "",
      courses: [],
    });
  };

  useEffect(() => {
    if (message) {
      toast({
        variant: message.type,
        duration: 2000,
        title: message.text,
      });
    }
  }, [message]);

  useEffect(() => {
    const removeAllSearchParams = () => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      let id = url.searchParams.get("id");
      const name = url.searchParams.get("name")?.split("-").join(" ") || "";

      setData((prev) => ({
        ...prev,
        collegeId: id,
        collegeName: name,
      }));
      setCollegeInput(name);

      if (id && name) {
        setIsRedirect(true);
      }
      url.search = "";
      window.history.replaceState({}, "", url.toString());
    };
    removeAllSearchParams();
  }, [isModalOpen]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = "12321"; // Replace with actual token

        const response = await fetch(
          `https://api.admissionwala.com/api/get-courses-by-collegeid?college_id=${data.collegeId}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const result = await response.json();
        // console.log("API Data:", result);
        setData((prev) => ({
          ...prev,
          image: result.banner,
          courses: result.data,
        }));
      } catch (error) {
        console.error("API Error:", error);
      }
    };
    fetchData();
  }, [data.collegeId]);
  useEffect(() => {
    if (currentEditCollege) {
      setData({
        collegeId: currentEditCollege ? currentEditCollege.collegeId : "",
        collegeName: currentEditCollege ? currentEditCollege.collegeName : "",
        image: currentEditCollege ? currentEditCollege.image : "",
        courseId: currentEditCollege ? currentEditCollege.courseId : "",
        courseName: currentEditCollege?.courseName ?? "",
        courses: currentEditCollege ? currentEditCollege.courses : [],
      });
      setCollegeInput(currentEditCollege?.collegeName ?? "");
      setShowCollegeList(false);
      setShowCourseList(true);
    }
  }, [currentEditCollege]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    if (!collegeInput.trim()) return; // skip if input is empty

    const timeout = setTimeout(async () => {
      try {
        const url = `https://api.admissionwala.com/api/search-college-course-exam-listing?table_name=college&search_query=${collegeInput.trim()}`;
        const res = await fetch(url, { signal });

        if (!res.ok) throw new Error("Failed to fetch");

        const response = await res.json();
        setCollegeData(response.data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Fetch error:", err);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [collegeInput]);

  return (
    <Dialog
      open={isModalOpen}
      onOpenChange={() => {
        setOpenModal(false);
        setCollegeInput("");
        setCourseInput("");
        setShowCourseList(false);
        setShowCollegeList(false);
        setEditCollege(null);
        setIsRedirect(false);
        setData({
          collegeId: "",
          collegeName: "",
          image: "",
          courseId: "",
          courseName: "",
          courses: [],
        });
      }}
    >
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="text-lg font-semibold">
          {currentEditCollege ? "Update Selected" : "Add New"} College to
          Compare
        </DialogHeader>

        {/* College Input */}
        <div className="relative h-auto mt-2">
          <input
            type="search"
            className={`h-10 px-2 focus:outline-none border  ${
              (currentEditCollege || isRedirect) && "!uppercase"
            } rounded-md w-full`}
            placeholder="Search College..."
            value={collegeInput}
            onChange={(e) => {
              setCollegeInput(e.target.value);
              setShowCollegeList(true);
            }}
            onFocus={() => setShowCollegeList(true)}
            onBlur={() => setTimeout(() => setShowCollegeList(false), 100)}
            disabled={currentEditCollege || isRedirect}
          />
          {showCollegeList &&
            (!currentEditCollege || !isRedirect) &&
            collegeInput.trim() && (
              <ul className="absolute z-10 rounded-md overflow-hidden max-h-[300px] overflow-y-auto top-11 left-0 w-full bg-white border shadow-md">
                {collegeData.length > 0 ? (
                  collegeData.map((college) => (
                    <li
                      key={college.id}
                      className="cursor-pointer px-2 md:py-2 hover:bg-slate-100"
                      onClick={() => {
                        setCollegeInput(
                          removeDoubleQuotes(college.college_name)
                        );
                        setShowCollegeList(false);
                        setCourseInput("");
                        setShowCourseList(true);
                        setData((prev) => ({
                          ...prev,
                          collegeId: college.id,
                          collegeName: removeDoubleQuotes(college.college_name),
                        }));
                      }}
                    >
                      {removeDoubleQuotes(college.college_name)}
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
            placeholder="Search Course..."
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
                      setCourseInput(removeDoubleQuotes(course.course_name));
                      setData((prev) => ({
                        ...prev,
                        courseId: course.id,
                        courseName: removeDoubleQuotes(course.course_name),
                      }));
                      setShowCourseList(false);
                    }}
                  >
                    {removeDoubleQuotes(course.course_name)}
                  </li>
                ))
              ) : (
                <li className="p-2 text-gray-500">No courses found.</li>
              )}
            </ul>
          )}
        </div>

        <div className="flex gap-2  justify-end items-center mt-6">
          <button
            onClick={handleCancel}
            className=" bg-red-500 hover:bg-red-600 text-white py-2 px-3 rounded-md"
          >
            Cancel
          </button>
          <button
            onClick={handleSumbit}
            className=" bg-[var(--active-color)] hover:bg-blue-950 text-white py-2 px-3 rounded-md"
          >
            {currentEditCollege ? "Update" : "Add"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddAndEditCollegeModal;
