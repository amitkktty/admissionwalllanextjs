import CountryListAbroad from "@/components/MajorComponents/CountryListAbroad";
import ExpertSlide from "@/components/MajorComponents/ExpertSlide";
import HeroAbroad from "@/components/MajorComponents/HeroAbroad";
import MajorTimeLine from "@/components/MajorComponents/MajorTimeLine";
import SuccessStorySlide from "@/components/MajorComponents/SuccessStorySlide";
import UniversityAbroadSlide from "@/components/MajorComponents/UniversityAbroadSlide";
import { MdOutlineArrowForwardIos } from "react-icons/md";

const process = [
  "Register",
  "Career Counselling",
  "Entrance Test",
  "University Shortlist",
  "Application Submission",
  "Visa Processing",
  "Pre-Departure Guidance",
];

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

  const successStories = [
    {
      id: 1,
      name: "Anjali Verma",
      img: "https://example.com/images/anjali-verma.jpg",
      description:
        "Anjali transformed her passion for technology into a thriving career in AI, making impactful innovations in the industry.",
    },
    {
      id: 2,
      name: "Ravi Kumar",
      img: "https://example.com/images/ravi-kumar.jpg",
      description:
        "Ravi turned his startup idea into a leading e-commerce platform, empowering small businesses across the nation.",
    },
    {
      id: 3,
      name: "Priya Singh",
      img: "https://example.com/images/priya-singh.jpg",
      description:
        "Priya’s innovative approach to sustainable fashion led her brand to success, reducing waste in the fashion industry.",
    },
    {
      id: 4,
      name: "Rahul Desai",
      img: "https://example.com/images/rahul-desai.jpg",
      description:
        "Rahul built a revolutionary fintech app, helping millions manage their finances and investments more efficiently.",
    },
    {
      id: 5,
      name: "Simran Kaur",
      img: "https://example.com/images/simran-kaur.jpg",
      description:
        "Simran’s research in renewable energy earned her accolades, pushing the boundaries of green technology solutions.",
    },
    {
      id: 6,
      name: "Amit Shah",
      img: "https://example.com/images/amit-shah.jpg",
      description:
        "Amit’s software company became a leader in AI-driven analytics, providing critical insights to large enterprises.",
    },
    {
      id: 7,
      name: "Neha Gupta",
      img: "https://example.com/images/neha-gupta.jpg",
      description:
        "Neha's efforts in women’s empowerment led her to create a successful NGO helping underprivileged women start businesses.",
    },
    {
      id: 8,
      name: "Vikram Patel",
      img: "https://example.com/images/vikram-patel.jpg",
      description:
        "Vikram’s tech solutions for education transformed learning in rural areas, providing resources to thousands of students.",
    },
    {
      id: 9,
      name: "Sanya Mehta",
      img: "https://example.com/images/sanya-mehta.jpg",
      description:
        "Sanya pioneered a digital marketing strategy that helped local businesses reach global customers and expand their reach.",
    },
    {
      id: 10,
      name: "Karan Joshi",
      img: "https://example.com/images/karan-joshi.jpg",
      description:
        "Karan’s leadership in the blockchain space revolutionized digital transactions, making them more secure and accessible.",
    },
    {
      id: 11,
      name: "Maya Sharma",
      img: "https://example.com/images/maya-sharma.jpg",
      description:
        "Maya launched an online mental health platform, providing counseling and support to people across the world.",
    },
    {
      id: 12,
      name: "Arjun Reddy",
      img: "https://example.com/images/arjun-reddy.jpg",
      description:
        "Arjun’s breakthrough in AI research has led to significant improvements in autonomous vehicle safety and technology.",
    },
    {
      id: 13,
      name: "Kavya Sharma",
      img: "https://example.com/images/kavya-sharma.jpg",
      description:
        "Kavya’s efforts in agricultural tech improved crop yields, helping farmers increase production sustainably.",
    },
    {
      id: 14,
      name: "Manish Patel",
      img: "https://example.com/images/manish-patel.jpg",
      description:
        "Manish’s leadership in building eco-friendly smart cities earned him recognition in global sustainability forums.",
    },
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
          <img loading="lazy"
            src="/study-abroad/study-abroad-mbbs-r.png"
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
      <section className=" bg-[#f4f5eb] py-4 md:py-2">
        <div className="both-side-padding flex items-center justify-between gap-8 !container mx-auto">
          <div>
            <h1 className="text-2xl uppercase text-[var(--active-color)] font-semibold">
              abroad exams
            </h1>
            <h3 className="text-xl font-semibold">
              Study Abroad Exams: Your Key to Global Education
            </h3>
            <p className="text-sm text-[var(--muted-color)]">
              Prepare for exams like GRE, TOEFL, IELTS, SAT, and more to study
              at top universities abroad and open doors to worldwide career
              opportunities
            </p>
            <button className=" mt-7 flex items-center cursor-pointer hover:shadow-md hover:shadow-[var(--active-color)] gap-2 bg-[var(--active-color)] text-white text-sm py-2 px-4 rounded-sm">
              Know More <MdOutlineArrowForwardIos />
            </button>
          </div>
          <img loading="lazy"
            src="/study-abroad/study-abroad-exams-r.png"
            alt="exams"
            className="hidden md:block object-contain h-[250px]"
          />
        </div>
      </section>
      <section className="both-side-padding my-5 !container mx-auto">
        <div className=" text-center my-3">
          <h3 className=" font-semibold uppercase text-2xl text-[var(--active-color)]">
            Success Stories
          </h3>
          <h2 className=" text-lg font-semibold">
            Inspiring Success Stories: Turning Dreams into Reality
          </h2>
          <p className=" text-sm text-[var(--muted-color)]">
            Hear from students who turned their dreams into reality with our
            expert guidance and support. Your success starts here! 🚀
          </p>
        </div>
        <SuccessStorySlide object={successStories} />
      </section>
    </>
  );
};

export default page;
