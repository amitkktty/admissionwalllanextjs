import { BarLoader } from "react-spinners";
const BarLoaderComponent = () => {
  return (
    <div className=" h-fit w-full -mt-5 mb-5">
    <BarLoader color="#190e58" cssOverride={{
      width: "100%",
    }} />
  </div>
  )
}

export default BarLoaderComponent