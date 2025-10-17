import qs from "qs";
import { create } from "zustand";
const useAppStore = create((set) => ({
  // Initial states
  
  tabActiveTab: "",
  setTabActiveTab: (tab) => set({ tabActiveTab: tab }),

  isLoading: false,
  error: null,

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

  
  // filter Releated

  filterPageName: "",
  filterSearchParams: {},
  setFilterSearchParams: (params) => set({ filterSearchParams: params }),
  setFilterPageName: (name) => set({ filterPageName: name }),

  selectedFilters: {},
  setSelectedFilters: (filters) =>
    set({ selectedFilters: filters }),

  visitorCountData: [],
  totalVisitors: 0,
  isVisitorsFetch: false,

  // Footer data
  topColleges: [],
  topCourses: [],
  topExams: [],
  topCountries: [],
  setTopColleges: (data) => set({ topColleges: data }),
  setTopCourses: (data) => set({ topCourses: data }),
  setTopExams: (data) => set({ topExams: data }),
  setTopCountries: (data) => set({ topCountries: data }),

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
