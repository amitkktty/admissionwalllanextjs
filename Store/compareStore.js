import { create } from "zustand";

const comPareStore = create((set) => ({
  noOfCollegesWantToCompare: 4,
  isCompare: false,
  compareColleges: [],

  isModalOpen: false,

  // ✅ Message: { text: string, type: 'success' | 'error' }
  message: null,

  setOpenModal: (isOpen) => set({ isModalOpen: isOpen }),

  toggleCompare: () => set((state) => ({ isCompare: !state.isCompare })),

  setCompareColleges: (colleges) => set({ compareColleges: colleges }),

  // ✅ Set message (used internally)
  setMessage: (text, type = "success") =>
    set({ message: { text, type } }),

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
      const index = state.compareColleges.findIndex(
        (item) => item.collegeId === updatedCollege.collegeId
      );

      if (index !== -1) {
        const updated = state.compareColleges.map((item) =>
          item.collegeId === updatedCollege.collegeId
            ? { ...item, courseId: updatedCollege.courseId }
            : item
        );
        return {
          compareColleges: updated,
          message: {
            text: "Course updated for existing college.",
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

  // ✅ Remove College
  removeCollege: (collegeId) =>
    set((state) => ({
      compareColleges: state.compareColleges.filter(
        (item) => item.collegeId !== collegeId
      ),
      message: {
        text: "College removed.",
        type: "success",
      },
    })),
}));

export default comPareStore;
