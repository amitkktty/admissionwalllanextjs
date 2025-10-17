import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const MajorPagination = ({ totalPages, onPageChange }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [maxVisiblePages, setMaxVisiblePages] = useState(7);

  // Update visible pages based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setMaxVisiblePages(5); // Mobile: 3 pages
      } else {
        setMaxVisiblePages(7); // Desktop: 5 pages
      }
    };

    // Initial check
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup listener on component unmount
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page, event) => {
    setCurrentPage(page);
    onPageChange(page);

    // Add ripple effect
    const button = event.target;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;

    button.appendChild(ripple);
    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  const renderPageNumbers = () => {
    const pages = [];

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
      pages.push(
        <button
          key="start-ellipsis"
          className="px-1 pb-2 text-xl font-semibold mx-1 text-[var(--active-color)]"
          disabled
        >
          ...
        </button>
      );
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={(e) => handlePageClick(i, e)}
          className={`relative font-semibold px-3 py-1 mx-1 rounded overflow-hidden ${
            i === currentPage
              ? "bg-[var(--active-color)] text-white "
              : "text-[var(--active-color)]"
          }`}
        >
          {i}
        </button>
      );
    }

    if (endPage < totalPages) {
      pages.push(
        <button
          key="end-ellipsis"
          className="px-1 pb-2 text-xl font-semibold mx-1 text-[var(--active-color)]"
          disabled
        >
          ...
        </button>
      );
    }

    return pages;
  };

  return (
    <div className="flex max-w-full items-center justify-center space-x-2 mt-4">
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className={`relative px-2 py-1 rounded overflow-hidden ${
          currentPage === 1
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[var(--h-bg-color)] text-white hover:bg-[var(--active-color)] hover:shadow-md transition-all duration-200 ease-in-out hover:shadow-[var(--active-color)]"
        }`}
      >
        <ChevronLeft />
      </button>

      {renderPageNumbers()}

      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={`relative px-2 py-1 rounded overflow-hidden ${
          currentPage === totalPages
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[var(--h-bg-color)] text-white hover:bg-[var(--active-color)] hover:shadow-md transition-all duration-200 ease-in-out hover:shadow-[var(--active-color)]"
        }`}
      >
        <ChevronRight />
      </button>
    </div>
  );
};

export default MajorPagination;
