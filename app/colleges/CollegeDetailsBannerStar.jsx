"use client";

import StarRatings from "react-star-ratings";

const CollegeDetailsBannerStar = ({ object }) => {
  return (
    <p className="flex font-raleway mt-5 text-lg font-semibold items-center gap-1 md:gap-3">
      <StarRatings
        rating={object}
        starRatedColor="#FFB800"
        starDimension="30px"
        starSpacing="1px"
      />
      <span>8/10</span>
    </p>
  );
};

export default CollegeDetailsBannerStar;
