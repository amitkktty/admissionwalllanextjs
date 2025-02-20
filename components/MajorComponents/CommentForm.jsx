"use client";
import { useState } from "react";
import StarRatings from "react-star-ratings";

const CommentForm = () => {
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");

  const handleChange = (e) => {
    if (text.length < 500) {
      setText(e.target.value);
    }
    if (e.target.value.length < text.length) {
      setText(e.target.value); 
    }
  };

  const countWords = (inputText) => {
    // Split text by spaces, filter out empty strings
    return inputText.trim() === "" ? 0 : inputText.trim().split(/\s+/).length;
  };
  const changeRating = (newRating) => {
    setStars(newRating);
  };
  return (
    <div className="py-3 px-2 rounded-lg bg-white pb-[72px]">
      <h2 className="text-lg mb-2 font-raleway font-bold">Comment</h2>
      <StarRatings
        rating={stars}
        starRatedColor="#FFB800"
        starHoverColor="#FFB800"
        starDimension="30px"
        starSpacing="1px"
        changeRating={changeRating}
        numberOfStars={5}
        name="rating"
      />
      <textarea
        value={text}
        onChange={handleChange}
        className={`w-full mt-3 bg-[var(--college-card-bg-color)] p-3 border ${(text.length === 500)? 'border-red-700 focus:outline-red-600':'' } rounded-lg`}
        placeholder="Write your comment here..."
        rows="5"
      />
      <div className=" flex justify-end text-md text-[var(--muted-color)]">
       <span>{text.length}</span>/500
      </div>
      <button className=" mt-2 whitespace-nowrap  float-end hover:bg-[var(--h-bg-color)] hover:text-white py-3 px-5 border-[var(--active-color)] text-[var(--active-color)] bg-white rounded-lg font-raleway font-semibold text-sm  border-[1px] transition-all duration-200 ease-in ">
        Submit Now
      </button>
    </div>
  );
};

export default CommentForm;
