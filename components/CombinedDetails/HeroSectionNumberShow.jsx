

import { getRequest } from "@/app/helperFuncions";
import dynamic from "next/dynamic";
import Link from "next/link"; // essential Next.js feature, keep static

// Dynamically import NumberTicker (if it's animation-heavy or large)
const NumberTicker = dynamic(() => import("../ui/number-ticker"), {
  ssr: false, // assumes it uses browser APIs like `requestAnimationFrame`
});


const HeroSectionNumberShow = async () => {
  
  const { college, university, course, exam } = await getRequest("/hero-counters");

  return (
    <div className="flex justify-center md:justify-normal items-center gap-[2px] md:gap-2 flex-wrap divide-x h-5 md:h-full overflow-hidden  md:divide-x-2 bg-transparent  md:py-1">
      <Link
      data-aos="fade-right"
      data-aos-delay="100"
        href={"/colleges"}
        className=" hover:underline  cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 items-center ">
          <NumberTicker
            value={parseInt(college)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Colleges</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="200"
        href={"/universities"}
        className="pl-2hover:underline   cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 pl-1 md:pl-2 items-center ">
          <NumberTicker
            value={parseInt(university)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Universities</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="300"
        href={"/courses"}
        className="pl-2 hover:underline   cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 items-center ">
          <NumberTicker
            value={parseInt(course)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Courses</span>
          
        </p>
      </Link>
      <Link
      data-aos="fade-right"
      data-aos-delay="400"
        href={"/exams"}
        className="pl-2 hover:underline  cursor-pointer transition-all duration-200 ease-in-out  text-center"
      >
        
        <p className="flex gap-1 items-center ">
          <NumberTicker
            value={parseInt(exam)}
            className={"text-sm  font-semibold text-white"}
          />
          <span className="text-xs"><span className="text-sm md:inline hidden font-semibold">+</span> Exams</span>
          
        </p>
      </Link>
      
    </div>
  );
};

export default HeroSectionNumberShow;
