import { ChevronRight } from "lucide-react";
import Link from "next/link";

const KnowMoreSection = () => {
  return (
    <div
      data-aos="fade-up"
      className=" h-[250px] relative text-center bg-[var(--active-color)]  w-full object-cover"
    >
      <div className=" flex justify-center items-center flex-col  absolute top-0 left-0 h-full w-full">
        <h1
          data-aos="fade-up"
          className=" md:text-4xl text-2xl font-bold font-raleway  text-white"
        >
          Still Thinking, Where to Apply?
        </h1>
        <p
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-[14px]  px-5 md:px-3 font-sans text-white"
        >
          We are here to guide you at every single step of admission. Click
          here!
        </p>
        <Link
          href={"/application-form"}
          data-aos="fade-up"
          data-aos-delay="100"
          className=" flex justify-between items-center  transition-all duration-200 ease-in-out hover:scale-95 font-raleway font-semibold mt-4 bg-white  text-[var(--active-color)] py-2 px-4 rounded-sm"
        >
          Start Now <ChevronRight className="h-5" />
        </Link>
      </div>
    </div>
  );
};

export default KnowMoreSection;
