"use client";

import dynamic from "next/dynamic";
import Link from "next/link"; // Stays static – essential Next.js feature
import { FaArrowRightLong } from "react-icons/fa6"; // Stays static – lightweight icon

// ReactPlayer is large and uses window/document – should be client-only
const ReactPlayer = dynamic(() => import("react-player"), {
  ssr: false,
  loading: () => <p>Loading video...</p>, // optional loading fallback
});


const DetailsVIdeoIndex = () => {
  return (
    <section className=" my-5 video-container pb-5 ">
      <div className="both-side-padding !container mx-auto">
        <div className="flex flex-wrap items-center justify-center lg:justify-between">
          {/* Video Section */}
          <div data-aos='fade-right' className="w-full bg-[var(--college-card-bg-color)] h-[200px] md:h-[300px] rounded-lg overflow-hidden lg:w-1/2">
            <ReactPlayer
              width="100%"
             height='100%'
              url={`https://youtu.be/UTky8eipUhA?si=JIkmwyLhQzUcbbIc`}
              config={{
                youtube: {
                  playerVars: { showinfo: 1 },
                  rel: 0,
                },
              }}
              light={<img src='https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sbGVnZXxlbnwwfHwwfHx8MA%3D%3D' className="size-full object-cover" alt='Thumbnail' />}
              controls
            />
          </div>

          {/* Details Section */}
          <div data-aos='fade-left' className="w-full lg:w-1/2 mt-2 lg:mt-0 lg:pl-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-[var(--active-color)]">
              Discover Your Perfect College
            </h2>
            <p className="text-[var(--muted-color)] mt-2 text-md">
              Watch this short video to learn how we help students like you find
              the right college and courses. From top recommendations to
              detailed guides, we’ve got everything covered.
            </p>
            <ul className="mt-3 text-gray-700 space-y-2">
              <li>✅ Explore over 1,000 verified colleges</li>
              <li>✅ Compare rankings, courses, and fees</li>
              <li>✅ Get personalized recommendations</li>
            </ul>
            <Link
                href={"/get-started"}
                className="py-2 flex group mt-5 w-fit items-center gap-2 text-md font-sans px-5 text-white bg-[var(--active-color)]  transition-all duration-200 ease-in-out rounded-md"
              >
                Get Started <span className="transition-all duration-200 ease-in-out md:-ml-4 md:opacity-0 group-hover:ml-0 group-hover:opacity-100"><FaArrowRightLong /></span>
              </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailsVIdeoIndex;
