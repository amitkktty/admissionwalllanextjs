/**
 * Helper utilities for safely handling college data from API responses
 * with comprehensive fallback support
 */

/**
 * Safely get a value with a fallback
 * @param {*} value - The value to check
 * @param {*} fallback - The fallback value (default: "")
 * @returns {*} The value or fallback
 */
export const safeGet = (value, fallback = "") => {
  if (value === null || value === undefined || value === "") return fallback;
  return value;
};

/**
 * Safely get a string value with optional "N/A" as fallback
 * @param {string} value - The string value to check
 * @param {boolean} useNA - Whether to use "N/A" as fallback (default: false)
 * @returns {string} The string value or fallback
 */
export const safeString = (value, useNA = false) => {
  return safeGet(value, useNA ? "N/A" : "");
};

/**
 * Safely get a number value with fallback
 * @param {number} value - The number value to check
 * @param {number} fallback - The fallback value (default: 0)
 * @returns {number} The number value or fallback
 */
export const safeNumber = (value, fallback = 0) => {
  const num = parseFloat(value);
  return isNaN(num) ? fallback : num;
};

/**
 * Safely get an array value with fallback
 * @param {Array} value - The array value to check
 * @returns {Array} The array value or empty array
 */
export const safeArray = (value) => {
  return Array.isArray(value) ? value : [];
};

/**
 * Format placement package amount to readable format
 * @param {number|string} value - The package amount
 * @returns {string} Formatted package amount
 */
export const formatPackage = (value) => {
  if (!value) return "";
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return String(value);
  
  // Convert to lakhs if needed
  if (numValue >= 100000) {
    return `₹${(numValue / 100000).toFixed(2)} LPA`;
  }
  return `₹${numValue.toLocaleString('en-IN')}`;
};

/**
 * Format percentage value
 * @param {number|string} value - The percentage value
 * @returns {string} Formatted percentage
 */
export const formatPercentage = (value) => {
  if (!value) return "";
  return `${value}%`;
};

/**
 * Safely extract college data with all fallbacks
 * @param {Object} collegeData - Raw college data from API
 * @returns {Object} Safe college data with fallbacks
 */
export const getSafeCollegeData = (collegeData) => {
  if (!collegeData) return {};

  return {
    // Basic Info
    id: safeGet(collegeData.id, null),
    college_name: safeString(collegeData.college_name, "College"),
    popular_name: safeString(collegeData.popular_name),
    short_name: safeString(collegeData.short_name),
    
    // Location
    city_name: safeString(collegeData.city_name, "N/A"),
    state_name: safeString(collegeData.state_name, "N/A"),
    country_name: safeString(collegeData.country_name, "N/A"),
    region_name: safeString(collegeData.region_name),
    college_locality: safeString(collegeData.college_locality),
    
    // Images & Media
    banner: safeString(collegeData.banner, "/Banner-img/default-college-banner.png"),
    logo: safeString(collegeData.logo, "/Logo/default-logo.png"),
    gallery: safeArray(collegeData.gallery),
    college_video_url: safeString(collegeData.college_video_url),
    
    // Accreditation & Recognition
    approved_by: safeString(collegeData.approved_by, "N/A"),
    recognized_by: safeString(collegeData.recognized_by),
    affiliated_with: safeString(collegeData.affiliated_with),
    naac_grade: safeString(collegeData.naac_grade),
    
    // Rankings & Ratings
    state_rank: safeString(collegeData.state_rank),
    display_rank: safeString(collegeData.display_rank),
    college_rank_dunia: safeString(collegeData.college_rank_dunia),
    rating: safeGet(collegeData.rating, null),
    
    // Dates & Type
    established_year: safeString(collegeData.established_year, "N/A"),
    type_of_college: safeString(collegeData.type_of_college, "N/A"),
    
    // Campus
    campus_size: safeString(collegeData.campus_size),
    
    // Courses
    popular_courses: safeString(collegeData.popular_courses),
    courses: safeArray(collegeData.courses),
    
    // Fees
    fee_range: safeString(collegeData.fee_range),
    popular_course_fee: safeString(collegeData.popular_course_fee),
    fee_duration: safeString(collegeData.fee_duration),
    popular_course_fee_duration: safeString(collegeData.popular_course_fee_duration),
    
    // Placements
    avg_placement_package: safeGet(collegeData.avg_placement_package),
    highest_placement_package: safeGet(collegeData.highest_placement_package),
    placement_percentage: safeGet(collegeData.placement_percentage),
    student_passing_percentage: safeGet(collegeData.student_passing_percentage),
    total_companies_visited: safeNumber(collegeData.total_companies_visited),
    top_visited_companies: safeString(collegeData.top_visited_companies),
    highest_package_course_name: safeString(collegeData.highest_package_course_name),
    placement: safeString(collegeData.placement),
    placements: safeString(collegeData.placements),
    placement_detail_video_link: safeString(collegeData.placement_detail_video_link),
    
    // Facilities
    facilities: safeArray(collegeData.facilities),
    facility_ids: safeString(collegeData.facility_ids),
    facility_name: safeGet(collegeData.facility_name),
    
    // Content
    about_college: safeString(collegeData.about_college),
    short_description: safeString(collegeData.short_description),
    long_description: safeString(collegeData.long_description),
    facility_description: safeString(collegeData.facility_description),
    
    // Admission
    eligibility: safeString(collegeData.eligibility),
    document_required: safeString(collegeData.document_required),
    admission_process: safeString(collegeData.admission_process),
    exams_for_admission: safeString(collegeData.exams_for_admission),
    youtube_admission_process: safeString(collegeData.youtube_admission_process),
    
    // Other Details
    why_to_take_admission: safeGet(collegeData.why_to_take_admission),
    why_study_this_college: safeGet(collegeData.why_study_this_college),
    hotel_details: safeString(collegeData.hotel_details),
    faculty_details: safeGet(collegeData.faculty_details),
    scholarship: safeString(collegeData.scholarship),
    student_credit_card: safeString(collegeData.student_credit_card),
    
    // Contact
    contact_number: safeString(collegeData.contact_number),
    college_website_url: safeString(collegeData.college_website_url),
    
    // SEO
    slug: safeString(collegeData.slug),
    title: safeString(collegeData.title),
    description: safeString(collegeData.description),
    meta_title: safeString(collegeData.meta_title),
    meta_keyword: safeString(collegeData.meta_keyword),
    meta_description: safeString(collegeData.meta_description),
    og_title: safeString(collegeData.og_title),
    og_description: safeString(collegeData.og_description),
    og_image: safeString(collegeData.og_image),
    
    // Misc
    is_popular: safeGet(collegeData.is_popular, 0),
    isVerified: safeGet(collegeData.isVerified, 0),
    gallery_map: safeGet(collegeData.gallery_map),
    college_fest_video: safeString(collegeData.college_fest_video),
    
    // Reviews
    reviews: safeArray(collegeData.reviews),
  };
};

/**
 * Check if a field has valid content
 * @param {*} value - The value to check
 * @returns {boolean} True if value is valid
 */
export const hasContent = (value) => {
  if (value === null || value === undefined || value === "") return false;
  if (value === "N/A") return false;
  if (Array.isArray(value) && value.length === 0) return false;
  if (typeof value === "object" && Object.keys(value).length === 0) return false;
  return true;
};

/**
 * Filter array of images to only valid URLs
 * @param {Array} images - Array of image URLs
 * @returns {Array} Filtered array of valid image URLs
 */
export const filterValidImages = (images) => {
  if (!Array.isArray(images)) return [];
  return images.filter(
    (img) => img && typeof img === "string" && img.trim() !== ""
  );
};

/**
 * Generate safe hero section images from banner and gallery
 * @param {string} banner - Banner image URL
 * @param {Array} gallery - Gallery image URLs
 * @returns {Array} Combined and filtered image URLs
 */
export const getHeroSectionImages = (banner, gallery) => {
  const bannerImg = safeString(banner);
  const galleryImgs = filterValidImages(gallery);
  
  return [
    ...(bannerImg ? [bannerImg] : []),
    ...galleryImgs,
  ].filter((img) => img !== null && img !== undefined && img !== "");
};

/**
 * Format display text with conditional rendering
 * @param {string} prefix - Prefix text
 * @param {*} value - Value to display
 * @param {string} suffix - Suffix text
 * @returns {string|null} Formatted text or null
 */
export const formatDisplayText = (prefix = "", value, suffix = "") => {
  if (!hasContent(value)) return null;
  return `${prefix}${value}${suffix}`;
};

/**
 * Handle API response with error handling
 * @param {Object} response - API response object
 * @returns {Object|null} Data or null on error
 */
export const handleApiResponse = (response) => {
  if (!response) return null;
  if (!response.success) return null;
  return response.data || null;
};

/**
 * Clean HTML content for safe rendering
 * @param {string} html - HTML content
 * @returns {string} Cleaned HTML
 */
export const cleanHtml = (html) => {
  if (!html || typeof html !== 'string') return '';
  return html.trim();
};

