import AboutCounterAndVideoSection from "@/components/MajorComponents/AboutCounterAndVideoSection";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <>
      <div className="bg-[var(--college-card-bg-color)] py-5">
        <div className="both-side-padding !container mx-auto flex gap-10 justify-between items-center ">
          <div className="text-sm text-[var(--muted-color)] space-y-2">
            <h2 className="text-xl text-black font-bold">About US</h2>
            <p>
              At Admission Wala, we are dedicated to guiding students towards
              their dream colleges and career paths. Our mission is to provide
              comprehensive, personalized counseling services to help students
              make informed decisions about their higher education. With a team
              of experienced counselors and experts from various fields, we
              strive to offer guidance for college selection, exam preparation,
              application processes, and career planning.
            </p>
            <p>
              We understand that every student's journey is unique, which is why
              we tailor our services to meet individual needs. Whether you're
              looking for guidance on entrance exams, college recommendations,
              or scholarship opportunities, we're here to assist you every step
              of the way.
            </p>
            <p>
              Our platform also offers in-depth information on various colleges,
              courses, entrance exams, and more, helping students explore all
              their options before making crucial decisions. We believe that
              with the right information and support, every student can find a
              college that matches their aspirations and future goals.
            </p>
            <p>
              Let us be your trusted partner in shaping your future. Join us
              today and take the first step toward a successful college journey!
            </p>
          </div>
          <img src="/about/hero-r.png" className="hidden md:block" alt="about-hero" />
        </div>
      </div>
      <div className="about-bg-1">
        <div className="both-side-padding  my-5 py-5 !container mx-auto flex flex-row-reverse gap-10 justify-between items-center ">
          <div className="text-sm relative text-[var(--muted-color)] space-y-2">
            <p className=" absolute text-[var(--college-card-bg-color)] -top-3 z-[-1]  text-7xl font-bold uppercase">
              mission
            </p>
            <h2 className="text-xl pl-3 pt-1  text-black font-bold uppercase">
              Our Mission
            </h2>
            <p>
              At Admission Wala, our mission is to empower students with the
              knowledge, guidance, and support they need to achieve their
              educational and career aspirations. We are committed to providing
              personalized college counseling services that cater to each
              student's unique needs and goals.
            </p>
            <p>
              We aim to bridge the gap between students and their dream colleges
              by offering expert advice on college selection, entrance exams,
              application procedures, and scholarships. Our mission is to make
              the journey to higher education smoother, more informed, and less
              stressful for every student.
            </p>
            <p>
              Through a comprehensive approach and a dedicated team, we strive
              to guide students in making well-informed decisions that align
              with their interests, strengths, and long-term career ambitions.
              We believe in unlocking the full potential of each student and
              helping them take the right steps toward a successful academic and
              professional future.
            </p>
          </div>
          <img src="/about/mission.png"  className="hidden md:block" alt="about-mission" />
        </div>
      </div>
      <div className=" text-center py-5 bg-[var(--college-card-bg-color)]">
        <p className="text-[var(--muted-color)]">
          Join us and get exclusive education updates!{" "}
          <Link
            href={"#newsLetter"}
            className=" text-[var(--active-color)] hover:underline font-semibold"
          >
            Subscribe Now !
          </Link>
        </p>
      </div>
      <div  className="about-bg-2">
        <div className="both-side-padding my-5 py-5 !container mx-auto flex gap-10 justify-between items-center ">
          <div className="text-sm relative text-[var(--muted-color)] space-y-2">
            <p className=" absolute text-[var(--college-card-bg-color)] -top-3 z-[-1]  text-7xl font-bold uppercase">
              vision
            </p>
            <h2 className="text-xl pl-3 pt-1  text-black font-bold uppercase">
              Our Vision
            </h2>
            <p>
              Our vision at Admission Wala is to be the leading platform for
              college counseling, where students from all backgrounds can access
              the guidance and resources needed to navigate the complex
              educational landscape. We aspire to create a world where every
              student has the opportunity to pursue higher education confidently
              and successfully, regardless of their location or financial
              circumstances.
            </p>
            <p>
              We envision a future where personalized counseling services not
              only help students secure admissions to top universities but also
              prepare them for a fulfilling academic journey and rewarding
              career. By staying at the forefront of educational trends and
              embracing technology, we aim to continually innovate and provide
              our students with the tools to make informed decisions about their
              academic futures.
            </p>
            <p>
              Through our unwavering commitment to excellence and student
              success, we seek to shape a generation of empowered, educated
              individuals who will drive positive change in their communities
              and beyond.
            </p>
          </div>
          <img src="/about/vision.png"  className="hidden md:block" alt="about-vision" />
        </div>
      </div>
      <div className="both-side-padding !container mx-auto">
        <AboutCounterAndVideoSection/>
      </div>
    </>
  );
};

export default page;
