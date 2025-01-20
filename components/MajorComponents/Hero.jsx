import HeroSectionNumberShow from "@/components/CombinedDetails/HeroSectionNumberShow";
import HeroSearchBox from "@/components/HeroSearchBox";

const Hero = () => {
  
  return (
    <div className="bg-[var(--h-bg-color)] pb-1 flex flex-col justify-between relative h-[80dvh] md:max-h-[625px] max-h-[500px] text-white">
      <div className=" flex both-side-padding !container mx-auto h-full  items-center justify-between">
        <div className=" gap-7  w-full flex justify-center flex-col">
          <div className="lg:text-[48px] text-4xl text-center md:text-left font-bold ">
            <p className="md:whitespace-nowrap -mt-9 md:-mt-0">
              <span className="text-[#a9a3d3] ">From</span> College Admissions
            </p>
            <p className="md:mt-4">
              <span className="text-[#a9a3d3]">Being</span> Job Ready
            </p>
          </div>

          <HeroSearchBox/>
          <HeroSectionNumberShow/>
        </div>
        <div className="hidden md:flex justify-end w-full  bg-no-repeat ">
          <img
            src="/hero-section/right-image.png"
            alt="hero image"
            className="image-scale-anim object-contain"
          />
        </div>
      </div>
      
    </div>
  );
};

export default Hero;
