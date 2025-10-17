/**
 * Helper utilities for course data normalization
 * Handles both old and new API response structures
 */

/**
 * Normalize course data to handle both old and new API structures
 * 
 * Old Structure:
 * {
 *   id, name, shortName, slug, duration, averageFee, shortDesc,
 *   colleges: [], remaining_colleges
 * }
 * 
 * New Structure:
 * {
 *   id, course_name, course_short_name, degree_name, degree_short_name,
 *   slug, course_duration, fee_duration, mode, course_short_description
 * }
 * 
 * @param {Object} data - Raw course data from API
 * @returns {Object} Normalized course data with consistent field names
 */
export const normalizeCourseData = (data) => {
  if (!data) return {};

  // Check if it's new API structure (has course_short_name) or old structure (has shortName)
  const isNewStructure = data.hasOwnProperty('course_short_name') || 
                         data.hasOwnProperty('course_name') ||
                         data.hasOwnProperty('degree_short_name');

  return {
    id: data.id || null,
    
    // Course names - handle both structures
    shortName: isNewStructure 
      ? data.course_short_name || data.degree_short_name
      : data.shortName,
    
    name: isNewStructure
      ? data.course_name || data.degree_name
      : data.name,
    
    slug: data.slug || '',
    
    // Duration
    duration: isNewStructure
      ? data.course_duration
      : data.duration,
    
    // Mode (new structure only)
    mode: data.mode || '',
    
    // Fees - handle both structures
    averageFee: isNewStructure
      ? data.fee_duration 
        ? `${data.fee_duration}` 
        : data.popular_course_fee || null
      : data.averageFee,
    
    // Description
    shortDesc: isNewStructure
      ? data.course_short_description
      : data.shortDesc,
    
    // Degree info (new structure only)
    degreeShortName: data.degree_short_name || '',
    degreeName: data.degree_name || '',
    
    // Colleges (old structure only)
    colleges: data.colleges || [],
    remaining_colleges: data.remaining_colleges || 0,
    
    // Keep original data for reference if needed
    _original: data,
    _isNewStructure: isNewStructure,
  };
};

/**
 * Normalize an array of course data
 * @param {Array} courses - Array of course data
 * @returns {Array} Array of normalized course data
 */
export const normalizeCourseArray = (courses) => {
  if (!Array.isArray(courses)) return [];
  return courses.map(normalizeCourseData);
};

/**
 * Get display name for a course (with fallback)
 * @param {Object} courseData - Normalized course data
 * @returns {string} Display name
 */
export const getCourseDisplayName = (courseData) => {
  return courseData?.name || courseData?.degreeName || "Course";
};

/**
 * Get short name for a course (with fallback)
 * @param {Object} courseData - Normalized course data
 * @returns {string} Short name
 */
export const getCourseShortName = (courseData) => {
  return courseData?.shortName || courseData?.degreeShortName || "";
};

/**
 * Get description for a course (with fallback)
 * @param {Object} courseData - Normalized course data
 * @returns {string} Description
 */
export const getCourseDescription = (courseData) => {
  return courseData?.shortDesc || 
         "A comprehensive course designed to provide quality education and practical skills.";
};

/**
 * Check if course has college information
 * @param {Object} courseData - Normalized course data
 * @returns {boolean} True if has colleges
 */
export const hasCourseColleges = (courseData) => {
  return courseData?.colleges && courseData.colleges.length > 0;
};

/**
 * Format course fee for display
 * @param {string|number} fee - Fee amount
 * @returns {string} Formatted fee or "Coming Soon"
 */
export const formatCourseFee = (fee) => {
  if (!fee) return "Coming Soon";
  return String(fee);
};

/**
 * Get course URL
 * @param {Object} courseData - Normalized course data
 * @returns {string} Course URL path
 */
export const getCourseUrl = (courseData) => {
  return `/courses/${courseData?.slug || ''}`;
};

/**
 * Validate course data has minimum required fields
 * @param {Object} courseData - Course data to validate
 * @returns {boolean} True if valid
 */
export const isValidCourseData = (courseData) => {
  return !!(courseData && (courseData.name || courseData.course_name || courseData.degree_name));
};

/**
 * Convert new API structure to old structure for backward compatibility
 * @param {Object} newData - New API structure data
 * @returns {Object} Old structure data
 */
export const convertNewToOldStructure = (newData) => {
  if (!newData) return {};
  
  return {
    id: newData.id,
    name: newData.course_name || newData.degree_name,
    shortName: newData.course_short_name || newData.degree_short_name,
    slug: newData.slug,
    duration: newData.course_duration,
    averageFee: newData.fee_duration || newData.popular_course_fee,
    shortDesc: newData.course_short_description,
    mode: newData.mode,
    colleges: [],
    remaining_colleges: 0,
  };
};

/**
 * Safe extraction of course data from API response
 * @param {Object} apiResponse - API response object
 * @returns {Array} Array of normalized courses
 */
export const extractCoursesFromResponse = (apiResponse) => {
  if (!apiResponse) return [];
  
  // Handle different response structures
  const courses = apiResponse.courses || 
                  apiResponse.data?.courses || 
                  apiResponse.data || 
                  [];
  
  return normalizeCourseArray(Array.isArray(courses) ? courses : []);
};

/**
 * Group courses by degree type
 * @param {Array} courses - Array of normalized courses
 * @returns {Object} Courses grouped by degree type
 */
export const groupCoursesByDegree = (courses) => {
  if (!Array.isArray(courses)) return {};
  
  return courses.reduce((acc, course) => {
    const degreeType = course.degreeShortName || course.degree_short_name || 'Other';
    if (!acc[degreeType]) {
      acc[degreeType] = [];
    }
    acc[degreeType].push(course);
    return acc;
  }, {});
};

/**
 * Filter courses by duration
 * @param {Array} courses - Array of normalized courses
 * @param {string} duration - Duration to filter by (e.g., "3 years")
 * @returns {Array} Filtered courses
 */
export const filterCoursesByDuration = (courses, duration) => {
  if (!Array.isArray(courses)) return [];
  return courses.filter(course => course.duration === duration);
};

/**
 * Sort courses by name
 * @param {Array} courses - Array of normalized courses
 * @param {string} order - 'asc' or 'desc'
 * @returns {Array} Sorted courses
 */
export const sortCoursesByName = (courses, order = 'asc') => {
  if (!Array.isArray(courses)) return [];
  
  return [...courses].sort((a, b) => {
    const nameA = getCourseDisplayName(a).toLowerCase();
    const nameB = getCourseDisplayName(b).toLowerCase();
    
    if (order === 'asc') {
      return nameA.localeCompare(nameB);
    }
    return nameB.localeCompare(nameA);
  });
};

