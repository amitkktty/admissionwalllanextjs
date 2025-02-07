import CountryListAbroad from "@/components/MajorComponents/CountryListAbroad";
import ExpertSlide from "@/components/MajorComponents/ExpertSlide";
import HeroAbroad from "@/components/MajorComponents/HeroAbroad";
import MajorTimeLine from "@/components/MajorComponents/MajorTimeLine";
import UniversityAbroadSlide from "@/components/MajorComponents/UniversityAbroadSlide";
import { MdOutlineArrowForwardIos } from "react-icons/md";

const page = () => {
  const topUniversities = [
    {
      id: 1,
      name: "Harvard University",
      country: "USA",
      ranking: 1,
      img: "https://example.com/harvard.jpg",
      description:
        "World-renowned university known for excellence in research and education.",
    },
    {
      id: 2,
      name: "University of Oxford",
      country: "UK",
      ranking: 2,
      img: "https://example.com/oxford.jpg",
      description:
        "One of the oldest universities, offering top academic programs globally.",
    },
    {
      id: 3,
      name: "Stanford University",
      country: "USA",
      ranking: 3,
      img: "https://example.com/stanford.jpg",
      description:
        "Leading university in technology, business, and research innovation.",
    },
    {
      id: 4,
      name: "Massachusetts Institute of Technology (MIT)",
      country: "USA",
      ranking: 4,
      img: "https://example.com/mit.jpg",
      description:
        "Pioneer in science, engineering, and technological advancements.",
    },
    {
      id: 5,
      name: "University of Cambridge",
      country: "UK",
      ranking: 5,
      img: "https://example.com/cambridge.jpg",
      description:
        "Prestigious institution with a strong legacy in education and research.",
    },
    {
      id: 6,
      name: "ETH Zurich",
      country: "Switzerland",
      ranking: 6,
      img: "https://example.com/ethzurich.jpg",
      description:
        "Top European university excelling in science and engineering.",
    },
    {
      id: 7,
      name: "National University of Singapore (NUS)",
      country: "Singapore",
      ranking: 7,
      img: "https://example.com/nus.jpg",
      description:
        "Asia’s leading university with strong global research collaborations.",
    },
    {
      id: 8,
      name: "University of Toronto",
      country: "Canada",
      ranking: 8,
      img: "https://example.com/toronto.jpg",
      description:
        "Canada’s top university known for innovation and diverse programs.",
    },
    {
      id: 9,
      name: "Tsinghua University",
      country: "China",
      ranking: 9,
      img: "https://example.com/tsinghua.jpg",
      description:
        "China’s premier university, excelling in science and technology.",
    },
    {
      id: 10,
      name: "Australian National University (ANU)",
      country: "Australia",
      ranking: 10,
      img: "https://example.com/anu.jpg",
      description:
        "Australia’s top-ranked university with strong research and academics.",
    },
  ];

  const expert = [
    {
      id: 1,
      name: "Amit Kumar",
      img: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aW5kaWFuJTIwdGVhY2hlcnxlbnwwfHwwfHx8MA%3D%3D",
      experience: 5,
      description:
        "Expert in academic counseling, guiding students toward successful applications.",
    },
    {
      id: 2,
      name: "Priya Sharma",
      img: "https://plus.unsplash.com/premium_photo-1682089854123-740310ebad43?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aW5kaWFuJTIwdGVhY2hlcnxlbnwwfHwwfHx8MA%3D%3D",
      experience: 8,
      description:
        "Specializes in scholarship opportunities and personal statement refinement.",
    },
    {
      id: 3,
      name: "Rajesh Gupta",
      img: "https://media.istockphoto.com/id/1330084984/photo/portrait-of-indian-male-teacher-outside-of-library.jpg?s=612x612&w=0&k=20&c=Oe90Wxrwp20lvxempbnf8mvzqtWAcX40oZ4Egbkf61I=",
      experience: 10,
      description:
        "Experienced in graduate school applications, interview coaching, and strategy.",
    },
    {
      id: 4,
      name: "Sneha Desai",
      img: "https://media.istockphoto.com/id/1367498582/photo/indian-teacher-stock-photo.jpg?s=612x612&w=0&k=20&c=mVC_e-kpK0DPwrVg0e8ST7w6eBiAs9bMG7uGEGnfN_o=",
      experience: 6,
      description:
        "Guides students applying to medical schools with entrance exam strategies.",
    },
  ];
  const process = [
    "Register",
    "Career Counselling",
    "Entrance Test",
    "University Shortlist",
    "Application Submission",
    "Visa Processing",
    "Pre-Departure Guidance",
  ];

  return (
    <>
      <HeroAbroad />
      <CountryListAbroad />
      <section className=" bg-[var(--ask-question-bg-color)] py-4 md:py-2">
        <div className="both-side-padding flex items-center justify-between gap-8 !container mx-auto">
          <div>
            <h1 className="text-2xl uppercase text-[var(--active-color)] font-semibold">
              mbbbs
            </h1>
            <h3 className="text-xl font-semibold">
              Study MBBS Abroad: Your Gateway to a Global Medical Career
            </h3>
            <p className="text-sm text-[var(--muted-color)]">
              Study MBBS abroad at top universities, gain international
              exposure, advanced training, and unlock global career
              opportunities in medicine.
            </p>
            <button className=" mt-7 flex items-center cursor-pointer hover:shadow-md hover:shadow-[var(--active-color)] gap-2 bg-[var(--active-color)] text-white text-sm py-2 px-4 rounded-sm">
              Know More About MBBS <MdOutlineArrowForwardIos />
            </button>
          </div>
          <img
            src="/Others/study-abroad-mbbs-r.png"
            alt="mbbs"
            className="hidden md:block object-contain h-[250px]"
          />
        </div>
      </section>
      <section className="both-side-padding my-5 !container mx-auto">
        <div className=" text-center mb-3">
          <h3 className=" font-semibold uppercase text-2xl text-[var(--active-color)]">
            Out Experts
          </h3>
          <h2 className=" text-lg font-semibold">
            Get personalized guidance to help your application stand out and
            succeed.
          </h2>
          <p className=" text-sm text-[var(--muted-color)]">
            Receive expert advice and tailored support to enhance your
            application and increase your chances of success. Let us help you
            stand out!
          </p>
        </div>
        <ExpertSlide object={expert} />
        <h2 className="text-xl my-5  font-bold">
          Popular{" "}
          <span className="border-b-2 border-black">Abroad University</span>
        </h2>
        <UniversityAbroadSlide object={topUniversities} />
        <div>
          <h2 className="text-xl my-5  font-bold">
            Study Abroad{" "}
            <span className="border-b-2 border-black">Process</span>
          </h2>
          <MajorTimeLine object={process} />
        </div>
      </section>
    </>
  );
};

export default page;
