import Link from "next/link";
import React from "react";

const PopularCity = ({ object }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;
  return (
    // <div className="bg-white shadow-lg hover:shadow-none my-3  cursor-pointer transition-all duration-200 ease-in-out border flex gap-5 justify-center items-center flex-col py-3 px-5 rounded-lg">
    //   <img src="./popular-city/pune.png" alt="city" className=" h-[70px] w-[80px]" />
    //   <p className="text-md text-[var(active-color)] font-sans font-semibold">{object.name}</p>
    // </div>
    <Link href={`/colleges?city_id=${object.id}`} className="flex cursor-pointer items-center flex-col w-[155px] h-[150px] rounded-lg mix-blend-color-burn  hover:shadow-md hover:shadow-[#9090a86b] border transition-all duration-200 ease-in-out  py-3 ">
      <img src={`${image_url+'/'+object.city_logo}`} alt={object.city_name} className=" size-[70px] object-contain" />
      <h6 className="text-center mt-8 font-semibold  text-sm  capitalize ">{object.city_name}</h6>
    </Link>
  );
};

export default PopularCity;
