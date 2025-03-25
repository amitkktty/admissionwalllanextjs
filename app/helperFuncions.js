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


export { formatString, removeDoubleQuotes,fetchApi };
