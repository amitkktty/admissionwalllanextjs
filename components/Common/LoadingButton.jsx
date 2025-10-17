const LoadingButton = ({
  onClick = () => {},
  isLoading = false,
  text = "Load More",

  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`py-2 px-3 flex items-center gap-1 text-xs border ${
        isLoading
          ? "border-[var(--active-color)] bg-[var(--active-color)] text-white cursor-progress"
          : disabled
          ? "bg-white/50 cursor-not-allowed"
          : "bg-white"
      } hover:border-[var(--active-color)] text-[var(--active-color)] hover:text-white hover:bg-[var(--active-color)] shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize`}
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
      {isLoading ? "Loading..." :text}
    </button>
  );
};

export default LoadingButton;
