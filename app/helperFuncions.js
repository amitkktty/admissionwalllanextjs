import * as sanitizeHtml from "sanitize-html";
function formatString(input) {
  input = String(input)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  return input;
}

function removeDoubleQuotes(input) {
  if (!input) return "";
  const strInput = String(input);
  if (strInput.includes('"')) return strInput.replace(/"/g, "");
  return strInput;
}

function parseStringIntoArray(string) {
  try {
    // If already an array, return as is
    if (Array.isArray(string)) {
      return string;
    }
    
    // If null, undefined, or empty string
    if (string === null || string === undefined || string === "") {
      return [];
    }
    
    // Convert to string if not already
    const str = String(string).trim();
    
    // If it doesn't start with [ or {, it's a plain string
    if (!str.startsWith('[') && !str.startsWith('{')) {
      return [str];
    }
    
    // Try to parse the JSON string directly
    try {
      const parsed = JSON.parse(str);
      if (Array.isArray(parsed)) {
        return parsed;
      }
      // If parsed is an object, wrap it in an array
      if (typeof parsed === 'object' && parsed !== null) {
        return [parsed];
      }
      return [parsed];
    } catch (firstError) {
      // If first parse fails, try cleaning the string
      try {
        // Remove wrapping quotes if present
        let cleaned = str.replace(/^["'](.*)["']$/s, '$1');
        // Try to parse again
        const secondParsed = JSON.parse(cleaned);
        if (Array.isArray(secondParsed)) {
          return secondParsed;
        }
        return [secondParsed];
      } catch (secondError) {
        // Last attempt: replace single quotes with double quotes
        try {
          const finalCleaned = str.replace(/^'|'$/g, "").replace(/'/g, '"');
          const finalParsed = JSON.parse(finalCleaned);
          if (Array.isArray(finalParsed)) {
            return finalParsed;
          }
          return [finalParsed];
        } catch (finalError) {
          console.error("Error parsing string into array:", finalError);
          return [];
        }
      }
    }
  } catch (error) {
    console.error("Error parsing string into array:", error);
    return [];
  }
}

function parseArrayFromString(professorString) {
  try {
    // Step 1: Remove <p> tags if present
    let cleanedString = professorString.replace(/^<p>|<\/p>$/g, "").trim();

    // Step 2: Replace escaped newlines, carriage returns, and extra spaces
    cleanedString = cleanedString
      .replace(/\\r\\n/g, "")
      .replace(/\s{2,}/g, " ");

    // Step 3: Ensure object keys are wrapped in double quotes (valid JSON)
    cleanedString = cleanedString.replace(/([{,])\s*(\w+)\s*:/g, '$1"$2":');

    // Step 4: Remove any trailing commas before closing brackets
    cleanedString = cleanedString.replace(/,(\s*[}\]])/g, "$1");

    // Step 5: Parse the cleaned string into a JavaScript array of objects
    const result = JSON.parse(cleanedString);

    return result;
  } catch (error) {
    console.error("Error parsing professor data:", error);
    return [];
  }
}

async function fetchApi(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error("Fetch error:", error);
    return { success: false, error: error.message };
  }
}

function sanitizeEditorHtml(html) {
  return sanitizeHtml(html, {
    allowedTags: false, // allow all tags
    allowedAttributes: {
      "": ["style", "class", "data-"],
    },
    allowedStyles: false, // Allow all styles (removes style restrictions)
  });
}

async function postRequest(url, data = {}) {
  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const response = await fetch(`${backendUrl}${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_BEARER_TOKEN}`,
        credentials: "include",
      },
      credentials: "include",
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Request failed");
    }

    return result.data || result || [];
  } catch (error) {
    console.error("POST with Auth Error:", error.message);
    throw error;
  }
}

async function getRequest(url) {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
  const response = await fetch(`${backendUrl}${url}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_BEARER_TOKEN}`,
    },
    // credentials: "include",
  });

  const result = await response.json();

  if (!response.ok) {
    return [];
  }

  return result.data || result || [];
}

function formatDateTime(date, toReadable = true, isTime = false) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (toReadable) {
    // Accepts ISO string or Date object
    const d = new Date(date);
    if (isNaN(d)) return "";
    const day = d.getDate().toString().padStart(2, "0");
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    let hours = d.getHours();
    const minutes = d.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 => 12
    hours = hours.toString().padStart(2, "0");
    return `${day} ${month} ${year} ${isTime ? hours + " :" : ""} ${
      isTime ? minutes : ""
    } ${isTime ? ampm : ""}`;
  } else {
    // Accepts "D Month YYYY HH:MM AM/PM" and returns "YYYY-MM-DDTHH:MM"
    if (typeof date === "string") {
      const [day, month, year, time, ampm] = date.split(" ");
      const monthIndex = months.indexOf(month);
      if (day && monthIndex !== -1 && year && time && ampm) {
        let [hours, minutes] = time.split(":");
        hours = parseInt(hours, 10);
        if (ampm.toUpperCase() === "PM" && hours !== 12) {
          hours += 12;
        }
        if (ampm.toUpperCase() === "AM" && hours === 12) {
          hours = 0;
        }
        hours = hours.toString().padStart(2, "0");
        return `${year}-${(monthIndex + 1)
          .toString()
          .padStart(2, "0")}-${day.padStart(2, "0")}T${hours}-${minutes}`;
      }
    }
    return "";
  }
}

export {
  formatString,
  removeDoubleQuotes,
  fetchApi,
  parseStringIntoArray,
  parseArrayFromString,
  sanitizeEditorHtml,
  postRequest,
  getRequest,
  formatDateTime,
};
