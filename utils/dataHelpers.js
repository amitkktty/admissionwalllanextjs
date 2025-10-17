/**
 * Utility functions for data handling and formatting
 */

// Helper function to safely extract and clean data
export const safeGet = (value, fallback = "N/A") => {
  if (
    value === null ||
    value === undefined ||
    value === "" ||
    value === "null" ||
    value === "undefined"
  ) {
    return fallback;
  }
  return value;
};

// Helper function to clean and validate data
export const cleanData = (data) => {
  if (!data) return {};

  // Clean string values
  const cleaned = { ...data };
  Object.keys(cleaned).forEach((key) => {
    if (typeof cleaned[key] === "string") {
      cleaned[key] = cleaned[key].replace(/"/g, "").trim();
      if (
        cleaned[key] === "" ||
        cleaned[key] === "null" ||
        cleaned[key] === "undefined"
      ) {
        cleaned[key] = null;
      }
    }
  });

  return cleaned;
};

// Helper function to format placement package
export const formatPackage = (value) => {
  const cleanValue = safeGet(value);
  if (cleanValue === "N/A") return "N/A";

  const numValue = parseFloat(cleanValue);
  if (isNaN(numValue)) return "N/A";

  // Convert to lakhs if needed
  if (numValue >= 100000) {
    return `₹${(numValue / 100000).toFixed(1)} LPA`;
  }
  return `₹${numValue.toLocaleString()}`;
};

// Helper function to format number with plus sign
export const formatNumber = (value) => {
  const cleanValue = safeGet(value);
  if (cleanValue === "N/A") return "N/A";

  const numValue = parseInt(cleanValue);
  if (isNaN(numValue)) return "N/A";
  return `${numValue}+`;
};

// Helper function to format percentage
export const formatPercentage = (value) => {
  const cleanValue = safeGet(value);
  if (cleanValue === "N/A") return "N/A";

  const numValue = parseFloat(cleanValue);
  if (isNaN(numValue)) return "N/A";
  return `${numValue}%`;
};

// Helper function to format students placed
export const formatStudentsPlaced = (value) => {
  const cleanValue = safeGet(value);
  if (cleanValue === "N/A") return "N/A";

  const numValue = parseInt(cleanValue);
  if (isNaN(numValue)) return "N/A";
  return numValue.toLocaleString();
};

// Extract students placed from HTML table if available
export const extractStudentsPlaced = (collegeData) => {
  // Try to extract from placements HTML table
  if (collegeData?.placements) {
    // Look for "Total Number of Placements" in the HTML table
    const match = collegeData.placements.match(
      /Total Number of Placements.*?(\d+)/i
    );
    if (match && match[1]) {
      return match[1];
    }

    // Alternative pattern - look for placement data in table format
    const tableMatch = collegeData.placements.match(
      /<td[^>]*>(\d+)<\/td>\s*<\/tr>\s*<tr>\s*<td[^>]*>International Offers/i
    );
    if (tableMatch && tableMatch[1]) {
      return tableMatch[1];
    }
  }

  // Fallback to direct field if available
  return (
    collegeData?.total_students_placed ||
    collegeData?.students_placed ||
    collegeData?.student_passing_percentage
  );
};

// Extract multiple placement statistics from HTML table
export const extractPlacementStats = (collegeData) => {
  const stats = {
    totalOffers: null,
    totalPlacements: null,
    internationalOffers: null,
    increasePercentage: null,
    numberOfRecruiters: null,
    topRecruiters: null,
  };

  if (collegeData?.placements) {
    const html = collegeData.placements;

    // Extract Total Number of Offers
    const offersMatch = html.match(/Total Number of Offers.*?(\d+)/i);
    if (offersMatch) stats.totalOffers = offersMatch[1];

    // Extract Total Number of Placements
    const placementsMatch = html.match(/Total Number of Placements.*?(\d+)/i);
    if (placementsMatch) stats.totalPlacements = placementsMatch[1];

    // Extract International Offers
    const intlMatch = html.match(/International Offers.*?(\d+)/i);
    if (intlMatch) stats.internationalOffers = intlMatch[1];

    // Extract Percentage of Increase in Offers
    const increaseMatch = html.match(
      /Percentage of Increase in Offers.*?(\d+%)/i
    );
    if (increaseMatch) stats.increasePercentage = increaseMatch[1];

    // Extract Number Of Recruiters
    const recruitersMatch = html.match(/Number Of Recruiters.*?(\d+)/i);
    if (recruitersMatch) stats.numberOfRecruiters = recruitersMatch[1];

    // Extract Top Recruiters - improved parsing
    const topRecruitersMatch = html.match(
      /Top Recruiters.*?<td[^>]*>([^<]+)</i
    );
    if (topRecruitersMatch) {
      stats.topRecruiters = topRecruitersMatch[1].trim();
    } else {
      // Alternative pattern
      const altMatch = html.match(/Top Recruiters.*?([A-Za-z0-9\s,\.]+)/i);
      if (altMatch) {
        stats.topRecruiters = altMatch[1].trim();
      }
    }
  }

  return stats;
};

export function removeDoubleQuotes(input) {
  if (!input) return "";
  const strInput = String(input);
  if (strInput?.includes('"')) return strInput?.replace(/"/g, "");
  return strInput;
}

// Parse array from string (for JSON-like strings)
export const parseArrayFromString = (str) => {
  if (!str) return [];
  try {
    // Handle cases where string might be wrapped in quotes
    const cleaned = str.replace(/^["']|["']$/g, "");
    const parsed = JSON.parse(cleaned);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("Failed to parse array from string:", str);
    return [];
  }
};

// Validate and format college data
export const validateCollegeData = (data) => {
  if (!data || typeof data !== "object") {
    return {};
  }

  const validated = cleanData(data);

  // Ensure required fields have proper defaults
  const defaults = {
    college_name: "College Name Not Available",
    popular_name: "College",
    short_name: "CLG",
    avg_placement_package: "0",
    highest_placement_package: "0",
    placement_percentage: "0",
    total_companies_visited: "0",
    established_year: "Year Not Available",
    type_of_college: "Institute",
    approved_by: "Not Specified",
    campus_size: "Not Available",
    contact_number: "Contact Not Available",
    college_locality: "Location Not Available",
  };

  // Apply defaults for missing fields
  Object.keys(defaults).forEach((key) => {
    if (!validated[key] || validated[key] === "N/A") {
      validated[key] = defaults[key];
    }
  });

  return validated;
};
