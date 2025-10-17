import TypeWritterEffect from "@/components/TypeWritterEffect";

const loading = () => {
  return (
    <div className="bg-[#fffffff1]  md:min-h-[70dvh] min-h-[30dvh] flex justify-center items-center ">
      {/* <div className="flex items-center space-x-4">
        <div className="w-8 h-8 border-t-4 border-b-4 border-white rounded-full animate-spin"></div>
        <span className="text-lg font-semibold">Loading...</span>
      </div> */}
      {/* <div className="w-10 h-10 border-4 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div> */}
      <TypeWritterEffect/>
    </div>
  );
};

export default loading;
