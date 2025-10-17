"use client";
import { toast } from "@/hooks/use-toast";
import useAppStore from "@/Store/useAppStore";
import { useEffect, useState } from "react";
import StarRatings from "react-star-ratings";

const CommentForm = ({
  onSubmit = async () => {},
  length = 500,
  minLength = 10,
  forWhich = "",
}) => {
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { setAuthModalOpen, isUserLoggedIn } = useAppStore();

  const handleChange = (e) => {
    if (e.target.value.length < length) {
      setText(e.target.value);
    } else {
      toast({
        variant: "error",
        duration: 2000,
        title: `Only ${length} characters allowed`,
      });
    }
  };

  // const countWords = (inputText) => {
  //   // Split text by spaces, filter out empty strings
  //   return inputText.trim() === "" ? 0 : inputText.trim().split(/\s+/).length;
  // };

  const changeRating = (newRating) => {
    setStars(newRating);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (text.length < minLength) {
      toast({
        variant: "error",
        duration: 2000,
        title: `Please write at least ${minLength} characters`,
      });
      return;
    }
    if (stars === 0) {
      toast({
        variant: "error",
        duration: 2000,
        title: `Please select a rating`,
      });
      return;
    }

    if (!isUserLoggedIn) setAuthModalOpen();

    setIsLoading(true);
    await onSubmit(text, stars);
    setIsLoading(false);
  };

  useEffect(() => {
    if (isUserLoggedIn) handleSubmit();
  }, [isUserLoggedIn]);

  return (
    <form
      onSubmit={handleSubmit}
      className="py-3 px-2 rounded-lg bg-white pb-[72px]"
    >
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
        className={`w-full mt-3 bg-[var(--college-card-bg-color)] p-3 border ${
          text.length === 500 ? "border-red-700 focus:outline-red-600" : ""
        } rounded-lg`}
        placeholder={`Write your comment${
          forWhich && " for this " + forWhich
        } here...`}
        rows="5"
      />
      <div className=" flex justify-end text-md text-[var(--muted-color)]">
        <span>{text.length}</span>/500
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className={`mt-2 whitespace-nowrap flex items-center  float-end ${
          isLoading
            ? "bg-[var(--active-color)] text-white cursor-progress"
            : "text-[var(--active-color)] bg-white cursor-pointer"
        } hover:bg-[var(--h-bg-color)] hover:text-white py-3 px-5 border-[var(--active-color)]  rounded-lg font-raleway font-semibold text-sm  border-[1px] transition-all duration-200 ease-in`}
      >
        {isLoading && (
          <svg
            className="animate-spin  -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        {isLoading ? "Submitting..." : "Submit Now"}
      </button>
    </form>
  );
};

export default CommentForm;
