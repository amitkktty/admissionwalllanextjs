import { removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import { FaEye } from "react-icons/fa";

const MajorTable = ({ tableData, runSpan = false,isDownLoad = false }) => {
  // Helper function to check if a value is a valid URL
  // const isValidUrl = (value) => {
  //   try {
  //     new URL(value);
  //     return true;
  //   } catch {
  //     return false;
  //   }
  // };


  const isValidUrl = (value) => {
    const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w-./?%&=]*)?$/;
    return urlRegex.test(value);
  };

  // Preprocess rows to calculate rowspan and colspan for merging identical data
  const preprocessRows = (rows, columns, runSpan) => {
    const processedData = rows.map((row, rowIndex) => {
      const updatedRow = { ...row };
      if (runSpan) {
        // If runSpan is true, calculate rowspan
        columns.forEach((col) => {
          const key = col.toLowerCase();
          if (rowIndex === 0 || rows[rowIndex - 1][key] !== row[key]) {
            // First occurrence or different data
            updatedRow[`${key}_rowspan`] = rows
              .slice(rowIndex)
              .filter((r) => r[key] === row[key]).length;
          } else {
            // Same data, set rowspan to 0 to skip rendering
            updatedRow[`${key}_rowspan`] = 0;
          }
        });
      } else {
        // If runSpan is false, no rowspan or colspan, just return the row as is
        columns.forEach((col) => {
          updatedRow[`${col.toLowerCase()}_rowspan`] = 1; // Default to 1
        });
      }
      return updatedRow;
    });
    return processedData;
  };

  // Process rows based on runSpan condition
  const processedRows = preprocessRows(tableData.rows, tableData.columns, runSpan);

  // Function to handle the download action for each URL
  const handleDownload = (url) => {
    fetch(url)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        const urlObject = URL.createObjectURL(blob);
  
        link.setAttribute("href", urlObject);
        link.setAttribute("download", "Questions");  // Set the download file name here
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
  
        // Release the object URL after download
        URL.revokeObjectURL(urlObject);
      })
      .catch((error) => {
        console.error("Error downloading: ", error);
      });
  };
  

  return (
    <>
      {tableData.heading && (
        <h1 data-aos='fade-right' className="text-lg md:text-xl mb-3 font-raleway font-bold">
          {tableData.heading}
        </h1>
      )}
      {tableData.description && (
        <p data-aos='fade-up' className="text-sm text-[var(--muted-color)] mb-3">
          {tableData.description}
        </p>
      )}

      <div data-aos='fade-up' className="max-w-full scrollbar-hide overflow-x-auto">
        <table className="table-auto w-full overflow-auto border-collapse border border-gray-300">
          <thead>
            <tr className="bg-[var(--active-color)] text-white">
              {tableData.columns.map((col, index) => (
                <th
                  key={index}
                  className="border font-raleway text-sm border-gray-300 px-4 py-2 text-left font-bold"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {processedRows.map((row, rowIndex) => (
            <tr
                key={rowIndex}
                className="odd:bg-white text-sm text-[var(--active-color)] even:bg-gray-50"
              >
                {tableData.columns.map((col, colIndex) => {
                  const key = col.toLowerCase();
                  const value = row[key];
                  const rowspan = row[`${key}_rowspan`];

                  if (rowspan > 0) {
                    return (
                      <td
                        key={`${rowIndex}-${colIndex}`}
                        className={`border border-gray-300 px-4 py-1 ${
                          !value ? "bg-red-100 text-red-600" : ""
                        }`}
                        rowSpan={runSpan ? rowspan : 1} // Apply rowspan if runSpan is true
                      >
                        {value ? (
                          isValidUrl(value) ? (
                            <div className="flex gap-2 ">
                              <Link
                                href={value}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${isDownLoad?'flex gap-1 items-center border w-fit px-2 py-1 rounded-md border-[var(--active-color)] text-[var(--active-color)] hover:bg-[var(--active-color)] hover:text-white':'text-blue-500 underline'}`}
                              >
                                
                                {isDownLoad && <FaEye />}
                                {isDownLoad?('View'):value}
                              </Link>
                              {isDownLoad && <button
                                onClick={() => handleDownload(value)}
                                className="bg-[var(--active-color)] text-white px-2 py-1 rounded-md"
                              >
                                Download
                              </button>}
                            </div>
                          ) : (
                            removeDoubleQuotes(value)
                          )
                        ) : (
                          "N/A" // Default text for empty cells
                        )}
                      </td>
                    );
                  }
                  return null; // Skip rendering if rowspan is 0
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default MajorTable;
