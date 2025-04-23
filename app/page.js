import PopularCollegeCourses from "@/components/CombinedDetails/PopularCollegeCourses";
import PopularCollegesFilled from "@/components/CombinedDetails/PopularCollegesFilled";
import DetailsVIdeoIndex from "@/components/DetailsVIdeoIndex";
import HeroBottomCarsouel from "@/components/HeroBottomCarsouel";
import AdmissionProcessTimeLine from "@/components/MajorComponents/AdmissionProcessTimeLine";
import CountryFreeCounselling from "@/components/MajorComponents/CountryFreeCounselling";
import ExamPreParationSlide from "@/components/MajorComponents/ExamPreParationSlide";
import Hero from "@/components/MajorComponents/Hero";
import KnowMoreSection from "@/components/MajorComponents/KnowMoreSection";
import MajorVerticalTimeline from "@/components/MajorComponents/MajorVerticalTimeline";
import News from "@/components/MajorComponents/News";
import PopularCitySlide from "@/components/MajorComponents/PopularCitySlide";
import Testimonial from "@/components/MajorComponents/Testimonial";
import WhatWeProvide from "@/components/MajorComponents/WhatWeProvide";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";

// export async function generateMetadata() {
//   const frontend_url =
//     process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
//   const default_img = `${frontend_url}/meta_img/default.webp`;

//   const title = "Top Colleges, Universities & Courses in India | AdmissionWala";
//   const description =
//     "AdmissionWala helps you explore and compare the best colleges, universities, and courses in India. Get info on admissions, fees, cutoffs, placements & more.";
//   const url = frontend_url;

//   // JSON-LD: Website
//   const jsonLdWebSite = {
//     "@context": "https://schema.org",
//     "@type": "WebSite",
//     name: "AdmissionWala",
//     url: url,
//     description: description,
//     publisher: {
//       "@type": "Organization",
//       name: "AdmissionWala",
//       logo: {
//         "@type": "ImageObject",
//         url: `${frontend_url}/logo.png`,
//       },
//     },
//     sameAs: [
//       "https://www.facebook.com/admissionwala",
//       "https://www.twitter.com/admissionwala",
//       "https://www.instagram.com/admissionwala",
//       "https://www.linkedin.com/company/admissionwala",
//     ],
//   };

//   // JSON-LD: Breadcrumb
//   const jsonLdBreadcrumb = {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     itemListElement: [
//       {
//         "@type": "ListItem",
//         position: 1,
//         name: "Home",
//         item: url,
//       },
//     ],
//   };

//   // JSON-LD: FAQ (example)
//   const jsonLdFAQ = {
//     "@context": "https://schema.org",
//     "@type": "FAQPage",
//     mainEntity: [
//       {
//         "@type": "Question",
//         name: "What is AdmissionWala?",
//         acceptedAnswer: {
//           "@type": "Answer",
//           text: "AdmissionWala is an education portal that helps students find and compare colleges, universities, and courses across India.",
//         },
//       },
//       {
//         "@type": "Question",
//         name: "How can I apply to colleges via AdmissionWala?",
//         acceptedAnswer: {
//           "@type": "Answer",
//           text: "You can search for your desired college, read details, and click on 'Apply Now' to proceed with the application through our platform.",
//         },
//       },
//       {
//         "@type": "Question",
//         name: "Is AdmissionWala free to use?",
//         acceptedAnswer: {
//           "@type": "Answer",
//           text: "Yes, AdmissionWala is completely free for students to explore and apply to colleges.",
//         },
//       },
//     ],
//   };

//   return {
//     title,
//     description,
//     keywords: [
//       "top colleges in India",
//       "university admission 2025",
//       "best courses after 12th",
//       "engineering colleges",
//       "medical colleges",
//       "college comparison",
//       "admission guidance",
//       "AdmissionWala",
//     ],
//     alternates: {
//       canonical: url,
//     },
//     openGraph: {
//       title,
//       description,
//       url,
//       siteName: "AdmissionWala",
//       images: [
//         {
//           url: default_img,
//           width: 1200,
//           height: 630,
//           alt: "AdmissionWala - Explore Top Colleges in India",
//         },
//       ],
//       locale: "en_US",
//       type: "website",
//     },
//     twitter: {
//       card: "summary_large_image",
//       title,
//       description,
//       images: [default_img],
//       site: "@admissionwala",
//     },
//     other: {
//       "ld-json-website": JSON.stringify(jsonLdWebSite),
//       "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
//       "ld-json-faq": JSON.stringify(jsonLdFAQ),
//     },
//   };
// }

const page = () => {
  const data = [
    {
      id: "1",
      des: "IIT Patna has recently introduced a comprehensive AI-based curriculum designed for undergraduate students. This initiative aims to prepare students for the evolving demands of the tech industry, focusing on machine learning, deep learning, and real-world applications.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-23",
      time: "10:00 AM",
      category: "Education",
      author: "Dr. Ramesh Kumar",
    },
    {
      id: "2",
      des: "VIT Vellore continues to shine as one of the top private universities in India. Known for its cutting-edge research and innovation, the institution has recently established a dedicated center for renewable energy and sustainability studies.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-22",
      time: "03:30 PM",
      category: "Research",
      author: "Prof. Anita Sharma",
    },
    {
      id: "3",
      des: "Delhi University has announced its updated admission guidelines for the 2025 academic year. The revised process aims to streamline admissions through a centralized portal while emphasizing diversity and inclusivity in student intake.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-21",
      time: "12:45 PM",
      category: "Admissions",
      author: "Dr. Sanjay Mehta",
    },
    {
      id: "4",
      des: "JNU students have once again showcased their technical expertise by winning the national robotics championship held in Bangalore. The winning team developed a fully autonomous robot designed for disaster response scenarios.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-20",
      time: "05:15 PM",
      category: "Achievements",
      author: "Ms. Priya Verma",
    },
    {
      id: "5",
      des: "Lalit Narayan Mithila University (LNMU) has launched a new scholarship program aimed at supporting economically disadvantaged students. This program is expected to benefit over 1,000 students annually, providing both financial aid and mentorship opportunities.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-19",
      time: "09:30 AM",
      category: "Scholarship",
      author: "Dr. Vishal Pandey",
    },
    {
      id: "6",
      des: "BITS Pilani has partnered with leading tech companies to conduct advanced research in semiconductor technology. This collaboration aims to boost India’s capabilities in microchip production and establish the university as a global hub for semiconductor innovation.",
      img: "https://images.pexels.com/photos/1369476/pexels-photo-1369476.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2025-01-18",
      time: "11:00 AM",
      category: "Technology",
      author: "Prof. Neha Kapoor",
    },
  ];

  const news = [
    {
      id: 1,
      title: "College Fest 2024: A Grand Celebration",
      date: "2024-12-13",
      imgUrl: "images/news_2.jpg",
      description: "A grand event celebrating culture and education.",
      category: "college",
    },
    {
      id: 2,
      title: "New Sports Facility Opens in Town",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Providing opportunities for the next generation.",
      category: "college",
    },
    {
      id: 3,
      title: "Art Exhibition Highlights Local Talent",
      date: "2024-11-23",
      imgUrl: "images/news_7.jpg",
      description: "An artistic journey showcasing incredible talent.",
      category: "college",
    },
    {
      id: 4,
      title: "Government Launches Digital Initiative",
      date: "2024-11-28",
      imgUrl: "images/news_6.jpg",
      description: "Pioneers team up for a brighter future.",
      category: "counselling",
    },
    {
      id: 5,
      title: "Startup Wins Prestigious Award",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Pioneers team up for a brighter future.",
      category: "counselling",
    },
    {
      id: 6,
      title: "Art Exhibition Highlights Local Talent",
      date: "2024-12-09",
      imgUrl: "images/news_4.jpg",
      description: "An artistic journey showcasing incredible talent.",
      category: "counselling",
    },
    {
      id: 7,
      title: "Tech Giants Announce Collaboration",
      date: "2024-12-05",
      imgUrl: "images/news_4.jpg",
      description: "Pioneers team up for a brighter future.",
      category: "counselling",
    },
    {
      id: 8,
      title: "Major Breakthrough in AI Technology",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Experts share valuable advice for students.",
      category: "counselling",
    },
    {
      id: 9,
      title: "Counseling Sessions: Tips for Students",
      date: "2024-12-14",
      imgUrl: "images/news_7.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "college",
    },
    {
      id: 10,
      title: "Counseling Sessions: Tips for Students",
      date: "2024-11-28",
      imgUrl: "images/news_6.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      id: 11,
      title: "Expert Advice for Students",
      date: "2024-12-11",
      imgUrl: "images/news_9.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      id: 12,
      title: "Counseling Sessions: Tips for Students",
      date: "2024-11-30",
      imgUrl: "images/news_2.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      id: 13,
      title: "Expert Advice for Students",
      date: "2024-12-14",
      imgUrl: "images/news_7.jpg",
      description: "Innovators achieve remarkable milestones.",
      category: "counselling",
    },
    {
      id: 14,
      title: "Breaking News: Innovations in Technology",
      date: "2024-12-19",
      imgUrl: "images/today_1.jpg",
      description: "Discover groundbreaking advancements reshaping our future.",
      category: "today",
    },
    {
      id: 15,
      title: "Economic Growth Forecast Released",
      date: "2024-12-19",
      imgUrl: "images/today_2.jpg",
      description: "Experts predict steady growth for the coming year.",
      category: "today",
    },
    {
      id: 16,
      title: "New Art Museum Opens in Downtown",
      date: "2024-12-19",
      imgUrl: "images/today_3.jpg",
      description:
        "A celebration of creativity and culture in the heart of the city.",
      category: "today",
    },
    {
      id: 17,
      title: "Health Tips for the Winter Season",
      date: "2024-12-19",
      imgUrl: "images/today_4.jpg",
      description: "Stay healthy and active during the colder months.",
      category: "today",
    },
    {
      id: 18,
      title: "Major Sports Event Draws Crowds",
      date: "2024-12-19",
      imgUrl: "images/today_5.jpg",
      description: "Fans gather to witness thrilling sports action.",
      category: "today",
    },
    {
      id: 19,
      title: "Local Startup Raises Millions in Funding",
      date: "2024-12-19",
      imgUrl: "images/today_6.jpg",
      description: "Innovation and determination lead to success.",
      category: "today",
    },
    {
      id: 20,
      title: "Environmental Awareness Campaign Launches",
      date: "2024-12-19",
      imgUrl: "images/today_7.jpg",
      description: "Communities come together to protect the planet.",
      category: "today",
    },
    {
      id: 21,
      title: "Education Reforms Announced",
      date: "2024-12-19",
      imgUrl: "images/today_8.jpg",
      description: "New policies aim to improve student outcomes nationwide.",
      category: "today",
    },
    {
      id: 22,
      title: "Tech Giants Reveal Latest Gadgets",
      date: "2024-12-19",
      imgUrl: "images/today_9.jpg",
      description: "Cutting-edge technology unveiled at the annual expo.",
      category: "today",
    },
    {
      id: 23,
      title: "Community Celebrates Cultural Festival",
      date: "2024-12-19",
      imgUrl: "images/today_10.jpg",
      description: "A vibrant showcase of tradition and heritage.",
      category: "today",
    },
  ];

  const admissionTimeLine = [
    {
      title: "Registration",
      description:
        "Guide students in creating their accounts on the admission platform. Ensure they input accurate details for a smooth process.",
    },
    {
      title: "Application Form Review",
      description:
        "Assist students in filling out their application forms. Double-check for completeness and accuracy before submission.",
    },
    {
      title: "Document Verification",
      description:
        "Verify students' documents (mark sheets, ID proof, etc.) to ensure they meet the college’s admission requirements.",
    },
    {
      title: "Fee Payment Assistance",
      description:
        "Guide students through the secure online fee payment process. Ensure they keep a record of payment receipts for future reference.",
    },
    {
      title: "Final Confirmation",
      description:
        "After application review, confirm the student’s admission. Assist them with the final steps to secure their seat in the college.",
    },
  ];

  return (
    <>
      <Hero />
      {/* <HeroSlider/> */}
      <div className="h-10 bg-[var(--h-bg-color)] w-screen"></div>
      <div
        data-aos="fade-up"
        className="  md:-mt-10 z-10 -mt-8  both-side-padding !container mx-auto"
      >
        <HeroBottomCarsouel object={data} />
      </div>
      {/* <HeroTest/> */}
      {/* <SelectTest/> */}
      <div className="py-5  both-side-padding !container mx-auto">
        <h2 className="text-xl pb-5  font-bold">Top Colleges</h2>
        <PopularCollegeCourses />
        <PopularCollegesFilled />
        <h2 data-aos="fade-right" className="text-xl mt-5 pt-5 mb-2  font-bold">
          Popular City
        </h2>
        <PopularCitySlide />
        {/* <StoryTest/> */}

        <div className="grid my-6 lg:grid-cols-2 py-5 pt-8 justify-between">
          <div data-aos="fade-right" className="flex gap-8 flex-col">
            <div className=" max-w-[544px] bg-[var(--lighter-bg-color)] p-4 rounded-lg h-full">
              <TrendingCourses />
            </div>
            <div
              data-aos="fade-up"
              data-aos-delay="150"
              className="max-w-[544px] bg-[var(--lighter-bg-color)] p-4 rounded-lg h-full"
            >
              <TrendingExams />
            </div>
          </div>
          <div
            data-aos="fade-left"
            className="hidden lg:flex justify-center items-center"
          >
            <img
              loading="lazy"
              src="/tranding-course-and-exam/r-side-img.png"
              alt=""
              className=" object-contain"
            />
          </div>
        </div>
      </div>
      {/* <VisualStorySection visualStory={visualStory} /> */}

      <KnowMoreSection />
      <DetailsVIdeoIndex />
      <div className="  my-5 both-side-padding !container mx-auto">
        <h2 data-aos="fade-right" className="text-xl mb-5  font-bold">
          <span className="">What</span> We Provide
        </h2>
        <WhatWeProvide />
      </div>
      <div className="bg-white my-5 ">
        <div className="both-side-padding  !container mx-auto py-5">
          <h2
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-xl mb-5  font-bold"
          >
            <span className="">Admission Process</span>
          </h2>
          <div className="hidden md:block">
            <AdmissionProcessTimeLine object={admissionTimeLine} />
          </div>
          <div className=" md:hidden">
            <MajorVerticalTimeline object={admissionTimeLine} />
          </div>
        </div>
      </div>
      <div className="bg-[url('/Others/wave-effect.png')] w-full object-cover  pt-12 pb-5 ">
        <div
          data-aos="fade-up"
          className="!container both-side-padding mx-auto"
        >
          <h2
            data-aos="fade-right"
            data-aos-delay="100"
            className="text-xl mb-5  font-bold"
          >
            <span className="">Exam Preparation</span>
          </h2>
          <ExamPreParationSlide />
        </div>
      </div>
      <div className=" both-side-padding !container mx-auto">
        <Testimonial />
      </div>

      {/* Study abroad */}
      {/* <div className="bg-[var(--light-green-color)] mt-15 pt-3">
        <div className=" both-side-padding !container mx-auto">
          <h2 className="text-xl mb-2  font-bold">
            <span className="">Study</span> Abroad !
          </h2>
          <img loading="lazy"
            src="/Others/countries.png"
            alt=""
            className=" md:h-[85vh] object-contain w-full"
          />
        </div>
        <div className="flex items-center justify-center pb-4">
          <button className=" bg-[var(--h-bg-color)] rounded-lg text-white py-2 px-3 text-sm font-semibold hover:bg-[var(--active-color)] hover:scale-95 transition-all duration-300 ease-in-out">
            Explore All Countries
          </button>
        </div>
      </div> */}
      <div className=" mt-5 both-side-padding !container mx-auto">
        <h2 data-aos="fade-right" className="text-xl mb-5  font-bold">
          <span className="">Latest</span> News
        </h2>
        <News object={news} />
      </div>
      <div data-aos="fade-up" className="custom-bg mt-16  ">
        <div className=" flex justify-between !container both-side-padding mx-auto">
          <img
            loading="lazy"
            data-aos="fade-right"
            src="/Others/free-counselling-left-area.png"
            alt=""
            className="lg:h-[220px] md:h-[200px] h-0"
          />
          <div data-aos="fade-left" className="lg:w-[47%] md:w-[35%] py-6">
            <h3 className=" font-bold text-lg uppercase text-white">
              <span className=" border-b-2 border-white">
                Personalized College
              </span>{" "}
              Counseling for Your Future
            </h3>
            <p className=" text-sm text-white  font-sans">
              Find the perfect college to match your goals and aspirations with
              our expert counseling services. From understanding your strengths
              and interests to recommending the best-fit colleges, we guide you
              every step of the way. Explore tailored advice on programs,
              scholarships, application strategies, and more to make your
              college journey stress-free and successful!
            </p>
            <button
              data-aos="fade-up"
              data-aos-delay="100"
              className=" text-sm font-semibold   text-white hover:font-semibold mt-3 shadow-xl rounded-lg border hover:scale-95  py-2 px-3 transition-all duration-300 ease-in-out "
            >
              Free Counselling
            </button>
          </div>
        </div>
      </div>
      {/* Country Freecouselling */}
      <div className=" bg-[var(--lighter-bg-color)]">
        <div className=" py-10 both-side-padding !container mx-auto">
          <CountryFreeCounselling />
        </div>
      </div>

      {/* Get In Touch */}
      {/* <div className="bg-[var(--brown-color)] py-3 text-white">
        <div className=" both-side-padding !container mx-auto ">
          <GetInTouch/>
        </div>
      </div> */}
    </>
  );
};

export default page;
