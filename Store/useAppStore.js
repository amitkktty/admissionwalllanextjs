import qs from "qs";
import { create } from "zustand";
const useAppStore = create((set) => ({
  // Initial states
  universityCount: 0,
  collegeCount: 0,
  courseCount: 0,
  examCount: 0,

  tabActiveTab: "",
  setTabActiveTab: (tab) => set({ tabActiveTab: tab }),

  colleges: [],
  courses: [],
  exams: [],
  collegeFilter: [],
  stream: [],

  filterResultCount: null,

  news: [],
  region: [],
  collegeNews: [],
  topColleges: [],
  courseNameList: [],
  topCourses: [],
  topExams: [],
  topCountries: [],
  topCollegeBasedOnCourse: [],
  filterData: [],
  isLoading: false,
  error: null,
  blogCategories: [],
  blogFilter: [],

  toastQueue: [], // Queue of toasts
  showToast: (message, type = "info") => {
    set((state) => ({
      toastQueue: [...state.toastQueue, { message, type }],
    }));
  },
  clearToast: () => set({ toastQueue: [] }), // Clear the entire queue
  removeToast: () =>
    set((state) => ({ toastQueue: state.toastQueue.slice(1) })),

  // Action to toggle the search state
  activeCourseId: '', // Default state
  setActiveCourseId: (id) => set({ activeCourseId: id }),

  isUserLoggedIn: true, // Default state
  setUserLoggedIn: (isOpen) => set({ isUserLoggedIn: isOpen }),
  handleLogOut: () =>
    set(() => ({ isUserLoggedIn: false, isAuthModalOpen: true })),

  isSearchOpen: false, // Default state
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  setSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),

  isCompareOpen: false, // Default state
  setIsCompareOpen: (isOpen) => set({ isCompareOpen: isOpen }),

  isFilterChange: false, // Default state
  setIsFilterChange: (state) => set({ isFilterChange: state }),

  isAskQuestionOpen: false, // Default state
  askedQuestion: "",
  setAskQuestionOpen: (isOpen) =>
    set({ isAskQuestionOpen: isOpen, askedQuestion: "" }),
  setAskedQuestion: (q) => set({ askedQuestion: q }),

  isStoryOpen: false, // Default state
  toggleStoryOpen: () => set((state) => ({ isStoryOpen: !state.isStoryOpen })),

  storyCurrenIndex: null,
  setStoryIndex: (index) => set({ storyCurrenIndex: index }),

  isShareMenuOpen: false, // Default state
  toggleShareMenu: () =>
    set((state) => ({ isShareMenuOpen: !state.isShareMenuOpen })),
  setShareMenuOpen: (isOpen) => set({ isShareMenuOpen: isOpen }),

  isAuthModalOpen: false, // Default state
  toggleAuthModal: () =>
    set((state) => ({ isAuthModalOpen: !state.isShareMenuOpen })),
  setAuthModalOpen: () => set({ isAuthModalOpen: true }),
  setAuthModalClose: () => set({ isAuthModalOpen: false }),

  isFilterOpen: false, // Default state
  toggleFilter: () => set((state) => ({ isFilterOpen: !state.isFilterOpen })),
  setFilterOpen: (isOpen) => set({ isFilterOpen: isOpen }),

  setCollegeFilter: (data) => set({ collegeFilter: data }),

  // fetch blog category

  fetchBlogCategory: async () => {
    try {
      set({ isLoading: true });

      const response = await fetch("/api/blog/category", {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const newsCategory = await response.json();

      set((state) => ({
        ...state,
        blogCategories: newsCategory, // Update Zustand state
      }));

      return newsCategory;
    } catch (error) {
      console.error("Error fetching news categories:", error);
      return null; // Ensures calling function knows an error occurred
    } finally {
      set({ isLoading: false }); // Ensures loading state resets
    }
  },

  // fetch stream
  fetchStream: async () => {
    try {
      set({ isLoading: true });

      const response = await fetch("/api/blog/stream", {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const stream = await response.json();

      set((state) => ({
        ...state,
        stream: stream, // Update Zustand state
      }));

      return stream;
    } catch (error) {
      console.error("Error fetching news categories:", error);
      return null; // Ensures calling function knows an error occurred
    } finally {
      set({ isLoading: false }); // Ensures loading state resets
    }
  },

  // fetch blog filter
  fetchBlogFilter: async () => {
    try {
      set({ isLoading: true });

      const response = await fetch("/api/blog/filter", {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const blogFilter = await response.json();

      set((state) => ({
        ...state,
        blogFilter: blogFilter, // Update Zustand state
      }));

      return blogFilter;
    } catch (error) {
      console.error("Error fetching news categories:", error);
      return null; // Ensures calling function knows an error occurred
    } finally {
      set({ isLoading: false }); // Ensures loading state resets
    }
  },

  // Fetch Api for specific table
  fetchTableCount: async (tableName) => {
    try {
      set({ isLoading: true });
      const response = await fetch(`/api/count/${tableName}`, {
        method: "GET",
      });

      if (!response.ok) throw new Error(`Failed to fetch ${tableName} count`);

      const { data } = await response.json();
      set({ isLoading: false });
      return data;
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchCount: async () => {
    try {
      set({ isLoading: true });
      const responseUniversity = await fetch("/api/count/university", {
        method: "GET",
      });
      const responseCollege = await fetch("/api/count/college", {
        method: "GET",
      });
      const responseCourse = await fetch("/api/count/course", {
        method: "GET",
      });
      const responseExam = await fetch("/api/count/exam", { method: "GET" });

      if (!responseUniversity.ok)
        throw new Error("Failed to fetch colleges count");
      if (!responseCollege.ok)
        throw new Error("Failed to fetch colleges count");
      if (!responseCourse.ok) throw new Error("Failed to fetch colleges count");
      if (!responseExam.ok) throw new Error("Failed to fetch colleges count");

      const dataUniversity = await responseUniversity.json();
      const dataCollege = await responseCollege.json();
      const dataCourse = await responseCourse.json();
      const dataExam = await responseExam.json();
      set({
        universityCount: dataUniversity.data,
        collegeCount: dataCollege.data,
        courseCount: dataCourse.data,
        examCount: dataExam.data,
        isLoading: false,
      });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // filter Releated

  filterPageName: "",
  filterSearchParams: {},
  setFilterSearchParams: (params) => set({ filterSearchParams: params }),
  setFilterPageName: (name) => set({ filterPageName: name }),

  selectedFilters: {},
  setSelectedFilters: (filters) =>
    set({ selectedFilters: filters }),

  fetchColleges: async (apiUrl, start = 0, end = 10) => {
    try {
      set({ isLoading: true });

      let fullUrl = apiUrl.includes("?") ? apiUrl + "&" : apiUrl + "?";

      fullUrl += "start=" + start + "&end=" + end;

      console.log("fullUrl", fullUrl);
      const response = await fetch(fullUrl, {
        method: "GET",
        headers: {
          "Content-Type": "x-www-form-urlencoded",
          Authorization: "Bearer 12321",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch colleges");
      }

      let res = await response.json();
      

      set({
        colleges: res.data,
        filterResultCount: res.totalCollegeCount || res.total_count,
        isLoading: false,
      });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  toggleEmptyColleges: () => set(() => ({ colleges: [] })),
  setCollegeData: (data) => set({ colleges: data, isLoading: false }),

  isResultDropdownOpen: false,
  filterSearchPageName: "",
  searchQuery: "",
  setSearchQuery: (q) => set({ searchQuery: q }),
  setFilterSearchPageName: (page) => set({ filterSearchPageName: page }),
  setResultDropdownOpen: (isOpen) => set({ isResultDropdownOpen: isOpen }),

  searchReasult: [],
  toggleSearchReasultEmpty: () => set(() => ({ searchReasult: [] })),

  fetchCollegesByQuery: async (q) => {
    try {
      let fullUrl = `https://api.admissionwala.com/api/search-college-course-exam-listing?table_name=college&search_query=${q}`;
      const response = await fetch(fullUrl, { method: "GET" });
      if (!response.ok) {
        throw new Error("Failed to fetch colleges");
      }
      // const data = await response.json();
      const { data } = await response.json();

      set({ searchReasult: Array.isArray(data) ? data : [] });
    } catch (error) {
      set({ error: error.message });
    }
  },
  fetchCoursesByQuery: async (q) => {
    try {
      let fullUrl = `https://api.admissionwala.com/api/search-college-course-exam-listing?table_name=course&search_query=${q}`;
      const response = await fetch(fullUrl, { method: "GET" });
      if (!response.ok) {
        throw new Error("Failed to fetch courses");
      }
      // const data = await response.json();
      const { data } = await response.json();

      set({ searchReasult: Array.isArray(data) ? data : [] });
    } catch (error) {
      set({ error: error.message });
    }
  },
  fetchExamsByQuery: async (q) => {
    try {
      let fullUrl = `https://api.admissionwala.com/api/search-college-course-exam-listing?table_name=exam&search_query=${q}`;
      const response = await fetch(fullUrl, { method: "GET" });
      if (!response.ok) {
        throw new Error("Failed to fetch exams");
      }
      // const data = await response.json();
      const { data } = await response.json();

      set({ searchReasult: Array.isArray(data) ? data : [] });
    } catch (error) {
      set({ error: error.message });
    }
  },

  fetchCourses: async (start, end) => {
    try {
      set({ isLoading: true });
      let fullUrl = `/api/courses`;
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
      const { data } = await response.json();

      set({ courses: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  toggleEmptyCourses: () => set(() => ({ courses: [] })),

  fetchExams: async (start, end) => {
    try {
      set({ isLoading: true });
      let fullUrl = `/api/exams`;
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
      const { data } = await response.json();

      set({ exams: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  toggleEmptyExams: () => set(() => ({ exams: [] })),

  fetchTopColleges: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch("/api/colleges/top_colleges");
      const { data } = await response.json();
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
      const response = await fetch("/api/courses/course_name_list");
      const data = await response.json();
      set({ courseNameList: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  fetchTopCollegeBasedOnCourse: async (id) => {
    try {
      set({ isLoading: true });
      const response = await fetch(
        `/api/colleges/top_colleges?course_id=${id}`
      );
      const { data } = await response.json();
      set({ topCollegeBasedOnCourse: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchTopExams: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch("/api/exams/top_exams");
      const data = await response.json();
      set({ topExams: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchRegions: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch(
        "https://api.admissionwala.com/api/get-data/region"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch regions");
      }
      const data = await response.json();
      set({ region: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  fetchTopCountries: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch("/api/countries/top_countries");
      if (!response.ok) {
        throw new Error("Failed to fetch regions");
      }
      const data = await response.json();
      set({ topCountries: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  loadCollegeFilterData: async (table_names) => {
    try {
      set({ isLoading: true }); // Set loading state to true

      const response = await fetch(
        "https://api.admissionwala.com/api/fetch-filter-data",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: qs.stringify({
            table_names: table_names.join(","), // Send comma-separated table names
            key: "12321", // Replace with your dynamic key
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to fetch filter data");

      const result = await response.json();
      const data = result.data; // Assuming the API returns an object with keys as table names
      console.log("filtrData", data);
      set((state) => {
        const updatedFilterData = { ...state.filterData }; // Copy the current state

        // Merge fetched data into filterData
        Object.keys(data).forEach((table_name) => {
          let final_table_name = table_name.replace("tbl_", "");
          updatedFilterData[final_table_name] = data[table_name];
        });

        return {
          filterData: updatedFilterData,
          isLoading: false,
          error: null,
        };
      });
    } catch (error) {
      console.error("Error while fetching filter data:", error);
      set({ error: error.message, isLoading: false }); // Set error if fetching fails
    }
  },

  loadCourseFilterData: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch("https://api.admissionwala.com/api/course-filter-sidebar", {
        method: "GET",
        headers: {
          Authorization: `Bearer 12321`,
        },
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const data = await response.json();
  
      set({ filterData: data.data, loading: false });
      console.log("sidebarDataCourse", data.data);
    } catch (error) {
      set({ error: error.message, loading: false });
      console.error("Failed to fetch sidebar data:", error);
    }
  },
  

  toggleEmptyFiltersData: () => set(() => ({ filterData: [] })),

  newsCategory: [],
  defaultNews: [],
  newsByCategory: [],

  setDefaultNews: (data) => set({ defaultNews: data }),

  fetchNewsCategory: async () => {
    try {
      set({ isLoading: true });
      const response = await fetch(
        "https://api.admissionwala.com/api/fetch-data-by-column?key=12321&table_name=tbl_news_category&columns=id,news_category as name"
      );
      if (!response.ok) {
        throw new Error("Failed to fetch news category");
      }
      const data = await response.json();
      set({ newsCategory: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },
  fetchNewsByCategory: async (id) => {
    let url =
      "https://api.admissionwala.com/api/college-course-exam-category-news?category_id=";

    try {
      set({ isLoading: true });
      if (id) {
        url += id;
      }

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }
      const data = await response.json();

      set({ newsByCategory: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  visitorCountData: [],
  totalVisitors: 0,
  isVisitorsFetch: false,

  trackVisitor: async () => {
    set({ loading: true, error: null });

    try {
      const res = await fetch("/api/visitors", {
        method: "POST",
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "API error");

      // Calculate total from result.data
      const total = result.data.reduce((sum, item) => {
        return sum + parseInt(item.total_visitors, 10);
      }, 0);

      set({
        visitorCountData: result.data,
        totalVisitors: total,
        isVisitorsFetch: true,
        loading: false,
      });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));

export default useAppStore;
