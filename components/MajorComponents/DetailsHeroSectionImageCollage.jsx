import React from "react";

const DetailsHeroSectionImageCollage = ({className}) => {
  return (
    <div className={className}>
      <div className="flex w-fit min-w-[16rem] mr-[10rem]  min-h-[19rem]  flex-col items-center justify-center ">
        <div className="relative">
          <div className="relative border border-white flex size-44 rotate-45 transform items-center justify-center overflow-hidden rounded-md bg-blue-500 shadow-lg">
            <img
              src="https://lh5.googleusercontent.com/p/AF1QipO7swGvAzY-_IudNbiE10wvxH0gvDCZeUQi52g-=w408-h306-k-no"
              alt=""
              className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
            />
          </div>

          <div className="absolute -top-9 -right-24">
            <div className="flex border border-white relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-red-500 ">
              <img
                src="https://lh5.googleusercontent.com/p/AF1QipO7swGvAzY-_IudNbiE10wvxH0gvDCZeUQi52g-=s483-k-no"
                alt=""
                className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
              />
            </div>
          </div>
          <div className="absolute top-10 -right-[170px]">
            <div className="flex border border-white relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-red-500 ">
              <img
                src="https://lh5.googleusercontent.com/p/AF1QipMapZXCvKoJtJLBC5bPQsekza_0MEsS43j6WS2f=w203-h152-k-no"
                alt=""
                className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
              />
            </div>
          </div>
          <div className="absolute -right-[92px] -bottom-9">
            <div className="flex border border-white relative overflow-hidden rounded-md h-24 w-24 rotate-45 transform items-center justify-center bg-red-500 ">
              <img
                src="https://lh5.googleusercontent.com/p/AF1QipOAqp3Yx5hGudqKD85TvXT3-xSH0Ye_c6JM4RCP=w203-h152-k-no"
                alt=""
                className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsHeroSectionImageCollage;
