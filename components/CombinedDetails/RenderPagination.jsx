'use client'

import MajorPagination from "../MajorPagination";

const RenderPagination = () => {
    const handlePageChange = (page) => {
        console.log("Current Page:", page);
      };
  return (
    <div className="my-3">
      <MajorPagination totalPages={50} onPageChange={handlePageChange} />
    </div>
  );
};

export default RenderPagination;
