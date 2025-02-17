"use client";

import useAppStore from "@/Store/useAppStore";
import Aos from "aos";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const FetchApiCallClientSide = () => {
  const {
    topColleges,
    fetchTopColleges,
    topCourses,
    fetchTopCourses,
    topExams,
    fetchTopExams,
    fetchTopCountries,
    topCountries,
    fetchCount,
    universityCount,
    collegeCount,
    courseCount,
    examCount,
    setSearchOpen,
    isSearchOpen,
  } = useAppStore();
  const router = useRouter();

  // useEffect(() => {
  //   const handleContextMenu = (e) => e.preventDefault();

  //   const handleKeyDown = (e) => {
  //     if (
  //       e.code === "F12" ||
  //       (e.ctrlKey &&
  //         e.shiftKey &&
  //         ["I", "J", "C"].includes(e.key.toUpperCase())) ||
  //       (e.ctrlKey && e.key.toUpperCase() === "U")
  //     ) {
  //       e.preventDefault();
  //     }
  //   };

  //   document.addEventListener("contextmenu", handleContextMenu);
  //   document.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     document.removeEventListener("contextmenu", handleContextMenu);
  //     document.removeEventListener("keydown", handleKeyDown);
  //   };
  // }, []);

  useEffect(() => {
    const handleKeydown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if ((event.ctrlKey || event.metaKey) && event.key === "d") {
        event.preventDefault();
        router.push("/dashboard");
      }
      if ((event.ctrlKey || event.metaKey) && event.key === "p") {
        event.preventDefault();
        router.push("/profile");
      }

      if (event.key === "Escape" && isSearchOpen) setSearchOpen(false);
    };
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);

  useEffect(() => {
    if (!universityCount || !collegeCount || !courseCount || !examCount) {
      fetchCount();
    }
    if (topColleges.length === 0) {
      fetchTopColleges();
    }
    if (topCourses.length === 0) {
      fetchTopCourses();
    }
    if (topExams.length === 0) {
      fetchTopExams();
    }
    if (topCountries.length === 0) {
      fetchTopCountries();
    }
  }, []);

  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);
};

export default FetchApiCallClientSide;
