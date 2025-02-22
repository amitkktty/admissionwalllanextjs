import HeroSectionNumberShow from "@/components/CombinedDetails/HeroSectionNumberShow";
import HeroSearchBox from "@/components/HeroSearchBox";
import { BorderBeam } from "../ui/border-beam";
import DetailsHeroSectionImageCollage from "./DetailsHeroSectionImageCollage";
import CardStackSlider from "../test/CardStackSlider";

const Hero = () => {
  return (
    <div className=" md:py-10 py-1 pb-12 flex flex-col justify-between relative  w-full h-[53vh] md:h-[73dvh] md:max-h-[641px]  text-white">
      <div className=" absolute top-0 left-0  bg-[var(--h-bg-color)]  size-full "></div>
      <div className=" absolute top-[10%] left-0  h-[80%] hidden md:block  bg-[#ffffff15]  w-[51%] rounded-r-full">
        {/* <BorderBeam
          colorFrom="#fff"
          colorTo="#6f61e9"
          borderWidth={2}
          duration={8}
          size={500}
        /> */}
      </div>
      <div className="  absolute size-full top-0 left-0  ">
        

        <div className=" both-side-padding !container mx-auto flex justify-between items-center h-full">
          <div className="flex flex-col gap-5">
            <div
              data-aos="fade-right"
              className="lg:text-[48px] pl-5  md:pl-0 text-4xl md:text-left font-bold"
            >
              <p className="md:whitespace-nowrap ">
                <span className="text-[var(--green-color)]">Your</span> Dream
                Colleges,
              </p>
              <p className="md:mt-4">
                <span className="text-[var(--green-color)]">At</span> One Place!
              </p>
              <p className="text-lg  text-[var(--muted-color)] font-normal mt-3">
                We&apos;ve got countless colleges covered to find the best fit
                for you!
              </p>
            </div>

            <HeroSearchBox />
            <div className="-mt-3 md:pl-8">
              <HeroSectionNumberShow />
            </div>
          </div>
          <div className="hidden md:block -mr-[2rem] -mb-4">
            <div className=" flex w-fit min-w-[16rem] mr-[9rem]   min-h-[19rem]  flex-col items-center justify-center ">
              <div className="relative">
                <div className="relative flex size-52 rotate-45 transform items-center justify-center overflow-hidden rounded-md bg-blue-500 shadow-lg">
                  <img
                    src="/test/c1.png"
                    alt=""
                    className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                  />
                </div>

                <div className="absolute -top-9 -right-[103px]">
                  <div className="flex relative overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                    <img
                      src="/test/c2.png"
                      alt=""
                      className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                    />
                  </div>
                </div>
                <div className="absolute top-12 -right-[185px]">
                  <div className="flex relative overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                    <img
                      src="/test/c3.png"
                      alt=""
                      className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                    />
                  </div>
                </div>
                <div className="absolute -right-[103px] -bottom-9">
                  <div className="flex relative overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                    <img
                      src="/test/c4.png"
                      alt=""
                      className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-9 -left-[103px]">
                  <div className="flex relative overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                    <img
                      src="/test/c2.png"
                      alt=""
                      className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                    />
                  </div>
                </div>
                <div className="absolute bottom-12 -left-[185px]">
                  <div className="flex relative overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                    <img
                      src="/test/c3.png"
                      alt=""
                      className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                    />
                  </div>
                </div>
                <div className="absolute -left-[103px] -top-9">
                  <div className="flex relative overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                    <img
                      src="/test/c4.png"
                      alt=""
                      className="absolute top-0 left-0 size-full scale-[1.39] -rotate-45"
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* <CardStackSlider/> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
