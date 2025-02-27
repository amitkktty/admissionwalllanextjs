function formatString(input) {
  input = String(input).toLowerCase();

  if (/[ '"\s]/.test(input)) {
    return input.replace(/['"]/g, "").replace(/\s+/g, "-");
  }

  return input;
}

function removeDoubleQuotes(input) {
  if (!input) return "";
  const strInput = String(input);
  if (strInput.includes('"')) return strInput.replace(/"/g, "");
  return strInput;
}

export { formatString, removeDoubleQuotes };
