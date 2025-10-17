const HeroTest = () => {
  return (
    <div className=" both-side-padding !container mx-auto flex justify-between items-center bg-[#f5f5f5]">
      <div className="bg-green-700">sdfghj</div>
      <div >
        <div className="flex w-fit min-w-[16rem] mr-[10rem]  min-h-[19rem]  flex-col items-center justify-center ">
          <div className="relative">
            <div className="relative flex size-44 rotate-45 transform items-center justify-center overflow-hidden rounded-md bg-blue-500 shadow-lg">
              <img
                src="https://lh5.googleusercontent.com/p/AF1QipM4SsmXbhSnQjIs95uL4qtaRBMfryPzEHorbN5Z=w426-h240-k-no"
                alt=""
                className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
              />
            </div>

            <div className="absolute -top-9 -right-24">
              <div className="flex relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                <img
                  src="https://lh5.googleusercontent.com/p/AF1QipM4SsmXbhSnQjIs95uL4qtaRBMfryPzEHorbN5Z=w426-h240-k-no"
                  alt=""
                  className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                />
              </div>
            </div>
            <div className="absolute top-10 -right-[170px]">
              <div className="flex relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                <img
                  src="https://lh5.googleusercontent.com/p/AF1QipM4SsmXbhSnQjIs95uL4qtaRBMfryPzEHorbN5Z=w426-h240-k-no"
                  alt=""
                  className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                />
              </div>
            </div>
            <div className="absolute -right-[92px] -bottom-9">
              <div className="flex relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                <img
                  src="https://lh5.googleusercontent.com/p/AF1QipM4SsmXbhSnQjIs95uL4qtaRBMfryPzEHorbN5Z=w426-h240-k-no"
                  alt=""
                  className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroTest;
