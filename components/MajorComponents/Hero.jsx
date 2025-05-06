import dynamic from "next/dynamic";
import { formatString } from "@/app/helperFuncions"; // Keep as-is: utility functions

// Dynamically loaded components
const HeroSectionNumberShow = dynamic(() => import("@/components/CombinedDetails/HeroSectionNumberShow"));
const HeroSearchBox = dynamic(() => import("@/components/HeroSearchBox"));

// Static imports for small libs and essentials
import { ArrowUpRight } from "lucide-react"; // stays static - very lightweight
import { MdArrowRightAlt } from "react-icons/md"; // stays static
import Link from "next/link"; // core Next.js feature, should remain static


const colleges = [
  {
    "id": 1,
    "name": "Indian Institute of Technology Patna",
    "short_name": "IIT Patna",
    "img": "https://example.com/iit-patna.jpg"
  },
  {
    "id": 2,
    "name": "National Institute of Technology Patna",
    "short_name": "NIT Patna",
    "img": "https://example.com/nit-patna.jpg"
  },
  {
    "id": 3,
    "name": "Patna University",
    "short_name": "PU",
    "img": "https://example.com/patna-university.jpg"
  },
  {
    "id": 4,
    "name": "Aryabhatta Knowledge University",
    "short_name": "AKU",
    "img": "https://example.com/aku-patna.jpg"
  },
  {
    "id": 5,
    "name": "Lalit Narayan Mithila University",
    "short_name": "LNMU",
    "img": "https://example.com/lnmu.jpg"
  },
  {
    "id": 6,
    "name": "Magadh University",
    "short_name": "MU",
    "img": "https://example.com/magadh-university.jpg"
  },
  {
    "id": 7,
    "name": "Bhupendra Narayan Mandal University",
    "short_name": "BNMU",
    "img": "https://example.com/bnmu.jpg"
  }
]



const Hero = () => {
  return (
    <div className="  py-1 pb-12 md:pb-0 flex flex-col justify-between relative  w-full h-[53vh] md:h-[70dvh] md:max-h-[570px]  text-white">
      <div className=" absolute top-0 left-0  bg-[var(--h-bg-color)]  size-full "></div>
      <div className=" absolute top-[10%] left-0  h-[80%] hidden md:block  bg-[#ffffff15]  w-[50%] rounded-r-full">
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
          <div className="hidden md:block -mb-4">
            <div className=" flex w-fit min-w-[16rem] mr-[7rem] 2xl:mr-[9rem]  min-h-[19rem]  flex-col items-center justify-center ">
              <div className="relative">
                <div className="relative group flex size-52 rotate-45 transform items-center justify-center overflow-hidden rounded-md bg-blue-500 shadow-lg">
                  <div className="absolute top-0 left-0 scale-[1.39] -rotate-45 size-full">
                    <img src="/test/c1.png" alt="" className="size-full  " />
                  </div>
                  <Link href={`/colleges/${colleges[0].id+ '-'+formatString(colleges[0].name)}`} className=" absolute flex flex-col gap-2 justify-center items-center px-4 top-0 left-0  -rotate-45 size-full scale-0 transition-all ease-in-out duration-500 group-hover:scale-[1.39] bg-[#000000a2]">
                    <h2 className=" text-white text-center mt-5 text-sm leading-4">{colleges[0].name}</h2>
                    <Link className=" bg-[#ffffffc4] group hover:bg-white transition-all ease-in-out duration-150 px-1 py-[2px] rounded-md flex items-center gap-[2px] text-xs text-[var(--active-color)]" href={`/colleges/${colleges[0].id+'-'+formatString(colleges[0].name)}`}>
                    Details <ArrowUpRight className="size-4 hidden group-hover:block" /> <MdArrowRightAlt className="size-4 group-hover:hidden" />
                    </Link>
                  </Link>
                </div>

                <div className="absolute -top-9 -right-[103px]">
                  <div className="flex relative group overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                  <div className="absolute top-0 left-0 scale-[1.39] -rotate-45 size-full">
                    <img src="/test/c2.png" alt="" className="size-full  " />
                  </div>
                  <Link href={`/colleges/${colleges[1].id+ '-'+formatString(colleges[1].name)}`} className=" absolute flex flex-col gap-1 justify-center items-center px-4 top-0 left-0  -rotate-45 size-full scale-0 transition-all ease-in-out duration-500 group-hover:scale-[1.39] bg-[#000000a2]">
                    <h2 className=" text-white text-center text-xs leading-4">{colleges[1].name}</h2>
                  </Link>
                  </div>
                </div>
                <div className="absolute top-12 -right-[185px]">
                  <div className="flex relative group overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                  <div className="absolute top-0 left-0 scale-[1.39] -rotate-45 size-full">
                    <img src="/test/c3.png" alt="" className="size-full  " />
                  </div>
                  <Link href={`/colleges/${colleges[2].id+ '-'+formatString(colleges[2].name)}`} className=" absolute flex flex-col gap-1 justify-center items-center px-4 top-0 left-0  -rotate-45 size-full scale-0 transition-all ease-in-out duration-500 group-hover:scale-[1.39] bg-[#000000a2]">
                    <h2 className=" text-white text-center  text-xs leading-4">{colleges[2].name}</h2>
                  </Link>
                  </div>
                </div>
                <div className="absolute -right-[103px] -bottom-9">
                  <div className="flex relative group overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                  <div className="absolute top-0 left-0 scale-[1.39] -rotate-45 size-full">
                    <img src="/test/c4.png" alt="" className="size-full  " />
                  </div>
                  <Link href={`/colleges/${colleges[3].id+ '-'+formatString(colleges[3].name)}`} className=" absolute flex flex-col gap-1 justify-center items-center px-4 top-0 left-0  -rotate-45 size-full scale-0 transition-all ease-in-out duration-500 group-hover:scale-[1.39] bg-[#000000a2]">
                    <h2 className=" text-white text-center  text-xs leading-4">{colleges[3].name}</h2>
                  </Link>
                  </div>
                </div>

                <div className="absolute -bottom-9 -left-[103px]">
                  <div className="flex relative group overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                  <div className="absolute top-0 left-0 scale-[1.39] -rotate-45 size-full">
                    <img src="/test/c4.png" alt="" className="size-full  " />
                  </div>
                  <Link href={`/colleges/${colleges[4].id+ '-'+formatString(colleges[4].name)}`} className=" absolute flex flex-col gap-1 justify-center items-center px-4 top-0 left-0  -rotate-45 size-full scale-0 transition-all ease-in-out duration-500 group-hover:scale-[1.39] bg-[#000000a2]">
                    <h2 className=" text-white text-center  text-xs leading-4">{colleges[4].name}</h2>
                  </Link>
                  </div>
                </div>
                <div className="absolute bottom-12 -left-[185px]">
                  <div className="flex relative group overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                  <div className="absolute top-0 left-0 scale-[1.39] -rotate-45 size-full">
                    <img src="/test/c3.png" alt="" className="size-full  " />
                  </div>
                  <Link href={`/colleges/${colleges[5].id+ '-'+formatString(colleges[5].name)}`} className=" absolute flex flex-col gap-1 justify-center items-center px-4 top-0 left-0  -rotate-45 size-full scale-0 transition-all ease-in-out duration-500 group-hover:scale-[1.39] bg-[#000000a2]">
                    <h2 className=" text-white text-center  text-xs leading-4">{colleges[5].name}</h2>
                  </Link>
                  </div>
                </div>
                <div className="absolute -left-[103px] -top-9">
                  <div className="flex relative group overflow-hidden rounded-md size-28 rotate-45 transform items-center justify-center bg-red-500 shadow-md">
                  <div className="absolute top-0 left-0 scale-[1.39] -rotate-45 size-full">
                    <img src="/test/c2.png" alt="" className="size-full  " />
                  </div>
                  <Link href={`/colleges/${colleges[6].id+ '-'+formatString(colleges[6].name)}`} className=" absolute flex flex-col gap-1 justify-center items-center px-4 top-0 left-0  -rotate-45 size-full scale-0 transition-all ease-in-out duration-500 group-hover:scale-[1.39] bg-[#000000a2]">
                    <h2 className=" text-white text-center  text-xs leading-4">{colleges[6].name}</h2>
                  </Link>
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
