import HeroSectionNumberShow from "@/components/CombinedDetails/HeroSectionNumberShow";
import HeroSearchBox from "@/components/HeroSearchBox";

const Hero = () => {
  return (
    <div className="bg-[var(--h-bg-color)] pb-1 flex flex-col justify-between relative h-[80dvh] md:max-h-[625px] max-h-[500px] text-white">
      <div className="flex both-side-padding !container mx-auto h-full items-center justify-between">
        {/* Left Container */}
        <div className="flex flex-col gap-7 w-full md:basis-7/12">
          <div className="lg:text-[48px] text-4xl text-center md:text-left font-bold">
            <p className="md:whitespace-nowrap -mt-9 md:-mt-0">
              <span className="text-[#a9a3d3]">From</span> College Admissions
            </p>
            <p className="md:mt-4">
              <span className="text-[#a9a3d3]">Being</span> Job Ready
            </p>
          </div>

          <HeroSearchBox />
          <HeroSectionNumberShow />
        </div>

        {/* Right Container (Image) */}
        <div className="hidden md:flex md:basis-5/12 justify-end bg-no-repeat">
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
