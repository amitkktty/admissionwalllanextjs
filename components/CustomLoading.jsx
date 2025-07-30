import { BarLoader } from "react-spinners";

{/* <div class="flex flex-row gap-2">
<div class="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.7s]"></div>
<div class="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.3s]"></div>
<div class="w-4 h-4 rounded-full bg-blue-700 animate-bounce [animation-delay:.7s]"></div>
</div> */}


const CustomLoading = () => {
  return (
    <div className=" h-fit w-full -mt-5 mb-5">
      <BarLoader color="#190e58" cssOverride={{
        width: "100%",
      }} />
    </div>


  );
};

export default CustomLoading;
