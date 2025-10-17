// 'use client'
// import { ChevronRight } from "lucide-react";
// import { useEffect } from "react";
// import React, { useState } from "react";
// import BranchList from "./BranchList";

// const Test = () => {
//     const courseList = [
//         { name: "Top College", subItems: ["Branch 1", "Branch 2", "Branch 3"] },
//         { name: "Branches", subItems: ["Branch 4", "Branch 5", "Branch 6"] },
//         { name: "Bsc", subItems: ["Mathematics", "Physics", "Chemistry",'Biology'] },
//         { name: "Services", subItems: ["Service 1", "Service 2", "Service 3"] },
//         { name: "News", subItems: ["News 1", "News 2", "News 3"] },
//         { name: "Careers", subItems: ["Open Positions", "Job Fairs", "Internships"] },
//         { name: "Events", subItems: ["Event 1", "Event 2", "Event 3"] },
//         { name: "Contact", subItems: ["Address", "Phone", "Email"] },
//       ];
 
      
//  const getSubItemsByName = (courseList, name) => courseList.find(item => item.name === name)?.subItems || [];
//   const [activeCourseList,setActiveCourseList] = useState(courseList[0].name)
//   const [activeSubItems, setActiveSubItems] = useState(getSubItemsByName(courseList, activeCourseList))

//   useEffect(() => {
//     setActiveSubItems(getSubItemsByName(courseList, activeCourseList))

//   }, [activeCourseList])

    
//   return (
//     <div className="relative group transition-all duration-700 ease-in-out">
//       <button className="px-4 py-2 text-nowrap font-medium text-white bg-blue-600 rounded hover:bg-blue-700 focus:outline-none focus:ring">
//         Mega Menu
//       </button>

//       <div className="fixed left-0 z-20  transform  w-screen overflow-hidden transition-all duration-700 ease-in-out  p-6 pt-1 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg group-hover:scale-100 origin-top !group-hover:h-auto group-hover:opacity-100">
        
//       </div>
//     </div>
//   );
// };

// export default Test;
