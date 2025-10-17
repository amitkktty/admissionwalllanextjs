const CustomLoading = () => {
  return (
    <div className="bg-gradient-to-r absolute top-0 left-0 z-[11111111111111] from-blue-800 via-purple-700 to-indigo-600 min-h-screen flex justify-center items-center text-white">
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 border-t-4 border-b-4 border-white rounded-full animate-spin"></div>
        <span className="text-lg font-semibold">Loading...</span>
      </div>
    </div>
  );
};

export default CustomLoading;
