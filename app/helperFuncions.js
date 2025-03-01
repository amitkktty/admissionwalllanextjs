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

export { formatString, removeDoubleQuotes };
