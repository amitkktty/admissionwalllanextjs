import React from 'react'

const BranchList = ({subStraemName}) => {
    const sybStream = [
        { name: "Branch 1", subItems: ["Computer Science 1", "Computer Science 2", "Computer Science 3"] },
        { name: "Branch 2", subItems: ["Computer Science 1", "Computer Science 2", "Computer Science 3"] },
        { name: "Branch 3", subItems: ["Computer Science 1", "Computer Science 2", "Computer Science 3"] },
        { name: "Branch 4", subItems: ["Computer Science 1", "Computer Science 2", "Computer Science 3"] },
        { name: "Branch 5", subItems: ["Computer Science 1", "Computer Science 2", "Computer Science 3"] },
        { name: "Branch 6", subItems: ["Computer Science 1", "Computer Science 2", "Computer Science 3"] },
        { name: "Mathematics", subItems: ["Mathematics 1", "Mathematics 2", "Mathematics 3"] },
        { name: "Physics", subItems: ["Physics 1", "Physics 2", "Physics 3"] },
        { name: "Chemistry", subItems: ["Chemistry 1", "Chemistry 2", "Chemistry 3"] },
        { name: "Biology", subItems: ["Biology 1", "Biology 2", "Biology 3"] },
        { name: "English", subItems: ["English 1", "English 2", "English 3"] },
     ]
 const getSubItemsByName = (courseList, name) => courseList.find(item => item.name === name)?.subItems || [];

 const filteredSubItems = getSubItemsByName(sybStream, subStraemName);
 
  return (
    <div className=''>
      <p className='font-bold text-black text-[16px]' >{subStraemName}</p>
      {filteredSubItems.map((item, index) => (
        <ul key={index}>
          <li className='text-sm text-[#7e7e7e] mt-2 cursor-pointer transition-all duration-200 ease-in-out hover:ml-2 hover:text-[#190e58] font-semibold'>{item}</li>
        </ul>
      ))}
    </div>
  )
}

export default BranchList
