const AdmissionProcessTimeLine = ({object}) => {


  return (
    <div className="container mx-auto px-4 py-8">      
      <div className="flex relative flex-col sm:flex-row sm:space-x-6 sm:overflow-x-auto">
        <div className="w-full top-5 absolute h-4 flex justify-center ">
          <div className=" h-full w-[82%] ml-5 rounded-md bg-green-100">

          </div>
        </div>
        {object.map((step, index) => (
          <div
            key={index}
            className="flex flex-col sm:w-1/5 w-full items-center mb-6 sm:mb-0"
          >
            <div
              className={`size-10 rounded-full z-20 ring-4 bg-[var(--active-color)] ring-[var(--green-color)] flex justify-center items-center mb-4 mt-2`}
            >
              <span className="text-white font-semibold">{index + 1}</span>
            </div>
            <h3 className="font-semibold text-[var(--active-color)] text-lg text-center">{step.title}</h3>
            <p className="text-gray-600 text-center">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default AdmissionProcessTimeLine;
