import { create } from "zustand";

const comPareStore = create((set) => ({
  noOfCollegesWantToCompare: 5,
  isCompare: false,
  compareColleges: [],

  isModalOpen: false,

  // ✅ Message: { text: string, type: 'success' | 'error' }
  message: null,

  setOpenModal: (isOpen) => set({ isModalOpen: isOpen }),

  toggleCompare: () => set((state) => ({ isCompare: !state.isCompare })),

  setCompareColleges: (colleges) => set({ compareColleges: colleges }),

  // ✅ Set message (used internally)
  setMessage: (text, type = "success") => set({ message: { text, type } }),

  // ✅ Add College (prevent exact match of collegeId + courseId)
  addCollege: (college) =>
    set((state) => {
      const exists = state.compareColleges.some(
        (item) =>
          item.collegeId === college.collegeId &&
          item.courseId === college.courseId
      );

      if (exists) {
        return {
          message: {
            text: "This college with the same course is already added.",
            type: "error",
          },
        };
      }

      return {
        compareColleges: [...state.compareColleges, college],
        message: {
          text: "College added successfully.",
          type: "success",
        },
      };
    }),

  // ✅ Edit College (update course if collegeId match, else add new)
  editCollege: (updatedCollege) =>
    set((state) => {
      const existing = state.compareColleges.find(
        (item) => item.collegeId === updatedCollege.collegeId
      );

      if (existing) {
        if (existing.courseId === updatedCollege.courseId) {
          return {
            message: {
              text: "This college and course already exist.",
              type: "error",
            },
          };
        }

        const updatedList = state.compareColleges.map((item) =>
          item.collegeId === updatedCollege.collegeId
            ? {
                ...item,
                courseId: updatedCollege.courseId,
                courseName: updatedCollege.courseName,
              }
            : item
        );

        return {
          compareColleges: updatedList,
          message: {
            text: "Course updated for this college.",
            type: "success",
          },
        };
      }

      return {
        compareColleges: [...state.compareColleges, updatedCollege],
        message: {
          text: "New college added.",
          type: "success",
        },
      };
    }),

  currentEditCollege: null,
  setEditCollege: (college) => set({ currentEditCollege: college }),

  // ✅ set edit Compare College

  resetCompareColleges: () => set({ compareColleges: [] }),

  // ✅ Remove College
  removeCollege: (collegeId, courseId) =>
    set((state) => ({
      compareColleges: state.compareColleges.filter(
        (item) => item.collegeId !== collegeId || item.courseId !== courseId
      ),
      message: {
        text: "College removed.",
        type: "success",
      },
  })),
}));

export default comPareStore;
