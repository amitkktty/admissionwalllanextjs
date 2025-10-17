import dynamic from 'next/dynamic';

// Dynamically import components
const SignUpCard = dynamic(() => import('@/app/career/SignUpCard'));
const CareerOptionCard = dynamic(() => import('@/components/CareerOptionCard'));
const CollegeCardSlide = dynamic(() => import('@/components/MajorComponents/CollegeCardSlide'));

// Regular import for dummyColleges as it's likely a constant data file
import dummyColleges from "@/app/constant";


const careerOptions = [
  {
    title: "Software Developer",
    description:
      "Build and develop cutting-edge applications with modern technologies.",
  },
  {
    title: "Data Analyst",
    description: "Analyze data to drive business insights and decision-making.",
  },
  {
    title: "Cybersecurity Specialist",
    description:
      "Protect systems and networks from security threats and attacks.",
  },
  {
    title: "Digital Marketer",
    description:
      "Plan and execute digital campaigns to enhance brand visibility and engagement.",
  },
  {
    title: "UI/UX Designer",
    description:
      "Create intuitive and visually appealing user interfaces for websites and apps.",
  },
];

const page = ({ params }) => {
  // const course_id = parseInt(params.course_key.split("-")[0]);

  return (
    <>

      <div className="h-fit py-5 md:h-[70dvh] md:max-h-[500px] bg-white ">
        <div className="both-side-padding !container mx-auto h-full flex justify-between gap-14 items-center">
          <div className="text-[var(--muted-color)]">
            <h1 className=" text-3xl md:text-4xl text-[var(--active-color)]  lg:text-5xl font-extrabold">
              Career Options
            </h1>
            <p className="my-1 md:my-2 text-sm md:mt-3">
              Completing this course opens up diverse career opportunities
              across multiple industries. With the skills and knowledge gained,
              you will be ready to take on exciting roles in established
              companies, startups, or even as a freelancer.
            </p>
            <p className="text-sm">
              Many industries actively seek professionals with these skills,
              offering excellent career growth and stability. Whether you&apos;re
              looking for a full-time job, freelance work, or further
              specialization, this course equips you with the right foundation.
              Need career guidance or job search support? We are here to help!
            </p>
          </div>
          <img
            src="/career/hero.png"
            alt="hero"
            className=" hidden md:block object-contain max-h-[80%]"
          />
        </div>
      </div>
      <div className="both-side-padding !container my-5 mx-auto">
        <h2 className=" text-2xl md:text-4xl text-[var(--active-color)] font-bold">
          <span className=" font-extrabold">Featured</span> Jobs
        </h2>

        <div className=" grid md:grid-cols-3 2xl:grid-cols-4 my-5 f gap-5">
          {careerOptions.map((option, index) => (
            <CareerOptionCard key={index} object={option} />
          ))}
        </div>
      </div>
      <div className="my-5 py-5 bg-white">
        <div className="both-side-padding !container mx-auto flex justify-between gap-8 items-start">
          <div>
            <h2 className=" text-2xl  md:text-4xl text-[var(--active-color)] font-bold">
              <span className=" font-extrabold">Work Culture</span> at Admission
              Wala
            </h2>
            <div className=" text-sm text-[var(--muted-color)] mt-3 space-y-2">
              <p>
                At <span className="font-bold">Admission Wala</span>, we are
                pioneers in college counseling, career guidance, and student
                mentorship, helping students make informed decisions about their
                education and future.
              </p>
              <p>
                We are a team of passionate professionals dedicated to providing
                top-notch guidance in college admissions, career planning, and
                educational opportunities. Our work culture is built on
                collaboration, continuous learning, and a commitment to
                excellence.
              </p>
              <p>
                At <span className="font-bold">Admission Wala</span>, we believe
                that every team member brings unique skills and perspectives,
                contributing to a positive and dynamic work environment. Whether
                you&apos;re working in counseling, content creation, digital
                marketing, or student support, we encourage innovation and
                creativity to make education more accessible for students across
                the country.
              </p>
              <p>
                Join us in shaping the future of student success while working
                in a friendly, growth-oriented, and flexible environment! 🚀
              </p>
            </div>
          </div>
          <img
            src="/career/up.png"
            className="w-[500px] hidden md:block object-cover"
            alt="work"
          />
        </div>
      </div>
      <div className="both-side-padding !container mx-auto">
        <div className="my-5">
          <h2 className=" text-2xl md:text-4xl text-[var(--active-color)] font-bold">
            How <span className=" font-extrabold">Admission Wala Works</span>{" "}
            for you
          </h2>
          <div className=" grid md:grid-cols-3 gap-5 md:gap-8 mt-5">
            <SignUpCard />

            <div className=" bg-white rounded-md">
              <img
                src="/career/expert.png"
                className=" size-full object-contain"
                alt="expert"
              />
            </div>
            <div className="bg-white rounded-md">
              <img
                src="/career/success.png"
                className=" size-full object-contain"
                alt="success"
              />
            </div>
          </div>
        </div>
        <h2
          data-aos="fade-right"
          className="text-lg md:text-xl mt-3 font-raleway font-bold capitalize "
        >
          <span className=" ">Recommend Colleges for you</span>
        </h2>
        <CollegeCardSlide object={dummyColleges} />
      </div>
    </>
  );
};

export default page;
