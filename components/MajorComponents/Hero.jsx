import HeroSectionNumberShow from "@/components/CombinedDetails/HeroSectionNumberShow";
import HeroSearchBox from "@/components/HeroSearchBox";

const Hero = () => {
  return (
    <div className="bg-[var(--h-bg-color)]  md:py-10 py-1 pb-12 flex flex-col justify-between relative  h-fit lg:h-[73dvh]  text-white">
      <div className="flex both-side-padding !container mx-auto h-full items-center justify-between">
        {/* Left Container */}
        <div className="flex flex-col gap-5 w-full md:basis-6/12">
          <div
            data-aos="fade-right"
            className="lg:text-[48px] pl-5 pt-10 md:pt-0 md:pl-0 text-4xl md:text-left font-bold"
          >
            <p className="md:whitespace-nowrap ">
              <span className="text-[#a9a3d3]">Your</span> Dream College,
            </p>
            <p className="md:mt-4">
              <span className="text-[#a9a3d3]">At</span> One Click!
            </p>
            <p className="text-lg  text-[var(--muted-color)] font-normal mt-3">
              We&apos;ve got countless colleges covered to find the best fit for
              you!
            </p>
          </div>

          <HeroSearchBox />
          <div className="px-3 md:-mt-3  flex justify-center md:px-0">
            <HeroSectionNumberShow />
          </div>
        </div>

        {/* Right Container (Image) */}
        <div
          data-aos="fade-left"
          className="hidden md:flex md:basis-6/12 justify-end bg-no-repeat"
        >
          <img loading="lazy"
            src="/hero-section/right-image.png"
            alt="hero image"
            className="image-scale-anim h-[20rem] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
