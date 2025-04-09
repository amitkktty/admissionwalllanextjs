import * as sanitizeHtml from 'sanitize-html';
function formatString(input) {
  input = String(input).toLowerCase()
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
      if (Array.isArray(string)) {
          return string;
      }
      if(string === null || string === undefined|| string === '') {
          return []; 
      }
      try {
          const parsed = JSON.parse(string);
          if (Array.isArray(parsed)) {
              return parsed;
          }
      } catch (error) {
          console.error("Invalid JSON string:", error);
      }

      const cleanedString = string
          .replace(/^'|'$/g, '')  
          .replace(/'/g, '"'); 

      
      return JSON.parse(cleanedString);
  } catch (error) {
      console.error("Error parsing gallery string:", error);
      return [];
  }
}

function parseArrayFromString(professorString) {
  try {
      // Step 1: Remove <p> tags if present
      let cleanedString = professorString.replace(/^<p>|<\/p>$/g, '').trim();

      // Step 2: Replace escaped newlines, carriage returns, and extra spaces
      cleanedString = cleanedString.replace(/\\r\\n/g, '').replace(/\s{2,}/g, ' ');

      // Step 3: Ensure object keys are wrapped in double quotes (valid JSON)
      cleanedString = cleanedString.replace(/([{,])\s*(\w+)\s*:/g, '$1"$2":');

      // Step 4: Remove any trailing commas before closing brackets
      cleanedString = cleanedString.replace(/,(\s*[}\]])/g, '$1');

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
      '': ['style', 'class', 'data-'],
    },
    allowedStyles: false, // Allow all styles (removes style restrictions)
  });
}


export { formatString, removeDoubleQuotes,fetchApi,parseStringIntoArray,parseArrayFromString,sanitizeEditorHtml, };
