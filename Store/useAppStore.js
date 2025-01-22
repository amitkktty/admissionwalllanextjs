import { create } from "zustand";

const useAppStore = create((set) => ({
  // Initial states
  
  collegeCount:0,
  courseCount:0,
  examCount:0,

  
  
  tabActiveTab : '',
  setTabActiveTab: (tab) => set({ tabActiveTab: tab }),


  colleges: [],
  collegeFilter:[],
  news: [],
  region:[],
  collegeNews: [],
  topColleges: [],
  courseNameList:[],
  topCourses: [],
  topCollegeBasedOnCourse:[],
  trendingCourses: [],
  trendingCities: [],
  isLoading: false,
  error: null,
 
 // Action to toggle the search state
  activeCourseId: null, // Default state
  setActiveCourseId: (id) => set({ activeCourseId: id }),

  isSearchOpen: false, // Default state
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  setSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),

  isFilterOpen: false, // Default state
  toggleFilter: () => set((state) => ({ isFilterOpen: !state.isFilterOpen })),
  setFilterOpen: (isOpen) => set({ isFilterOpen: isOpen }),

  setCollegeFilter: (data) => set({ collegeFilter: data }),

  // Actions

  // Fetch Api for specific table
  fetchTableCount: async (tableName) => {
    try {
      set({ isLoading: true });
      const response = await fetch(`/api/count/${tableName}`, { method: "GET" });

      if (!response.ok) throw new Error(`Failed to fetch ${tableName} count`);

      const {data} = await response.json();
      set({ isLoading: false });
      return data;
      
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  fetchCount: async () => {
    try {
      set({ isLoading: true });
      const responseCollege = await fetch("/api/count/college", { method: "GET" });
      const responseCourse = await fetch("/api/count/course", { method: "GET" });
      const responseExam = await fetch("/api/count/exam", { method: "GET" });

      if (!responseCollege.ok) throw new Error("Failed to fetch colleges count");
      if (!responseCourse.ok) throw new Error("Failed to fetch colleges count");
      if (!responseExam.ok) throw new Error("Failed to fetch colleges count");

      const dataCollege = await responseCollege.json();
      const dataCourse = await responseCourse.json();
      const dataExam = await responseExam.json();
      set({ collegeCount: dataCollege.data, courseCount: dataCourse.data, examCount: dataExam.data ,isLoading: false });
      
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  fetchColleges: async (start,end) => {
    try {
      set({ isLoading: true });
      let fullUrl = `/api/colleges`;
      if (start) {
        fullUrl += `?start=${start}`;
        if (end) {
          fullUrl += `&end=${end}`;
        }
      }
      const response = await fetch(fullUrl, { method: "GET" });
      if (!response.ok) {
        throw new Error("Failed to fetch colleges");
      }
      // const data = await response.json();
      const {data} = await response.json();
      
      set({ colleges: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  toggleEmptyColleges: () => set(() => ({ colleges: [] })),

  fetchTopColleges: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch("/api/colleges/top_colleges");
      const {data} = await response.json();
      set({ topColleges: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  fetchTopCourses: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch("/api/courses/top_courses");
      const data = await response.json();
      set({ topCourses: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  fetchCourseNameList: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch("/api/courses/course_list");
      const data = await response.json();
      set({ courseNameList: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  fetchTopCollegeBasedOnCourse: async (id) => {
    try {
      set({ isLoading: true });
      const response = await fetch(`/api/colleges/top_colleges?course_id=${id}`);
      const {data} = await response.json();
      set({ topCollegeBasedOnCourse: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchRegions: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch("https://admissioninnepal.in/api/get-data/region");
      if (!response.ok) {
        throw new Error("Failed to fetch regions");
      }
      const data = await response.json();
      set({ region: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  
  // fetchNews: async () => {
  //   try {
  //     set({ isLoading: true });
  //     const response = await fetch("/api/news");
  //     const data = await response.json();
  //     set({ news: data, isLoading: false });
  //   } catch (error) {
  //     set({ error: error.message, isLoading: false });
  //   }
  // },
  // fetchCollegeNews: async () => {
  //   try {
  //     set({ isLoading: true });
  //     const response = await fetch("/api/college-news");
  //     const data = await response.json();
  //     set({ collegeNews: data, isLoading: false });
  //   } catch (error) {
  //     set({ error: error.message, isLoading: false });
  //   }
  // },
  
  // fetchTrendingCourses: async () => {
  //   try {
  //     set({ isLoading: true });
  //     const response = await fetch("/api/trending-courses");
  //     const data = await response.json();
  //     set({ trendingCourses: data, isLoading: false });
  //   } catch (error) {
  //     set({ error: error.message, isLoading: false });
  //   }
  // },
  // fetchTrendingCities: async () => {
  //   try {
  //     set({ isLoading: true });
  //     const response = await fetch("/api/trending-cities");
  //     const data = await response.json();
  //     set({ trendingCities: data, isLoading: false });
  //   } catch (error) {
  //     set({ error: error.message, isLoading: false });
  //   }
  // },
  // fetchAllData: async () => {
  //   set({ isLoading: true });
  //   try {
  //     await Promise.all([
  //       useAppStore.getState().fetchColleges(),
  //       useAppStore.getState().fetchNews(),
  //       useAppStore.getState().fetchCollegeNews(),
  //       useAppStore.getState().fetchTopColleges(),
  //       useAppStore.getState().fetchTrendingCourses(),
  //       useAppStore.getState().fetchTrendingCities(),
  //     ]);
  //   } catch (error) {
  //     set({ error: error.message });
  //   } finally {
  //     set({ isLoading: false });
  //   }
  // },
}));

export default useAppStore;
