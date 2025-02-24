"use client";

import Link from "next/link";
import ReactPlayer from "react-player";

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
            data-aos='fade-up'
            data-aos-delay='200'
              href="/get-started"
              className="md:mt-8 mt-3 inline-block bg-[var(--active-color)] text-white px-6 py-3 rounded-lg shadow hover:bg-white hover:text-[var(--active-color)] transition duration-200"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailsVIdeoIndex;
