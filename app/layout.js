import localFont from "next/font/local";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./globals.css";
import Footer from "@/components/MajorComponents/Footer";
import Navbar from "@/components/Navbar";
import NewsLetter from "@/components/MajorComponents/NewsLetter";
import MegaSearch from "@/components/MajorComponents/MegaSearch";
import FetchApiCallClientSide from "@/components/FetchApiCallClientSide";
import ScrollProgress from "@/components/ui/scroll-progress";
import CompareDrawer from "@/components/MajorComponents/CompareDrawer";
import ShareDiv from "@/components/MajorComponents/ShareDiv";
import Modal from "@/components/test/Modal";

import TypeWritterLoader from "@/components/TypeWritterLoader";
import AskQuestion from "@/components/MajorComponents/AskQuestion";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import FixedIcon from "@/components/FixedIcon";

// export const metadata = {
//   title: "Admission Wala - #1 College Admission Portal for Students",
//   description:
//     "Discover top colleges, compare courses, and apply for admission seamlessly. Get expert guidance on entrance exams, scholarships, and study abroad options.",
//   keywords: [
//     "college admission",
//     "university admission",
//     "apply for college",
//     "best colleges in India",
//     "top universities",
//     "engineering admission",
//     "medical admission",
//     "MBA admission",
//     "B.Tech admission",
//     "study abroad",
//     "college scholarships",
//     "admission process",
//     "online college application",
//     "career guidance",
//     "higher education",
//     "top MBA colleges",
//     "private university admission",
//     "government college admission",
//     "best engineering colleges",
//     "best medical colleges",
//     "BBA admission",
//     "BCA admission",
//     "pharmacy admission",
//     "UG and PG courses",
//     "admission deadlines",
//     "college fee structure",
//     "best courses after 12th",
//     "educational consultancy",
//     "career counseling",
//     "entrance exams 2024",
//     "NIRF ranking colleges",
//     "IIT admissions",
//     "IIM MBA admissions",
//     "top study destinations",
//     "IELTS TOEFL exams",
//   ],
//   authors: [
//     { name: "Admission Wala Team", url: "https://admission-wala.netlify.app" },
//     // { name: "Education Experts", url: "https://admission-wala.netlify.app/about" },
//   ],
//   creator: "Admission Wala",
//   publisher: "Admission Wala",

//   openGraph: {
//     title: "Admission Wala - #1 College Admission Portal",
//     description:
//       "Compare top universities, explore courses, and apply for admissions seamlessly. Get expert guidance on scholarships, entrance exams, and study abroad options.",
//     url: "https://admission-wala.netlify.app",
//     siteName: "Admission Wala",
//     images: [
//       {
//         url: "https://admission-wala.netlify.app/Banner-img/banner.png", // Update with your banner image
//         width: 1200,
//         height: 630,
//         alt: "Admission Wala - Your Dream College at One Click",
//       },
//     ],
//     type: "website",
//     locale: "en_US",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Admission Wala - Find & Apply to Your Dream College",
//     description:
//       "Explore and apply to top colleges effortlessly. Compare universities, check eligibility, and get expert admission guidance.",
//     images: ["https://admission-wala.netlify.app/Banner-img/banner.png"], // Twitter preview image
//     site: "@admissionwala", // Update with your Twitter handle
//   },
//   robots:
//     "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
//   viewport: "width=device-width, initial-scale=1.0",
//   // manifest: "/site.webmanifest", // Optional: for PWA setup
//   category: "Education",

//   referrer: "origin-when-cross-origin",
//   applicationName: "Admission Wala",

//   alternates: {
//     canonical: "https://admission-wala.netlify.app", // Main URL for SEO ranking
//     languages: {
//       "en-US": "https://admission-wala.netlify.app",
//       // "hi-IN": "https://admission-wala.netlify.app/hi",
//     },
//   },
//   // verification: {
//   //   google: "your-google-verification-code", // Add your Google Search Console verification
//   //   bing: "your-bing-verification-code",
//   //   yandex: "your-yandex-verification-code",
//   // },
//   sitemap: "https://admission-wala.netlify.app/sitemap.xml",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`antialiased !overflow-x-hidden relative select-none bg-gradient-to-bl from-[#ececff] to-[#d7f7d7] `}>
        {/* <TypeWritterLoader/> */}
        <Navbar />
        <AskQuestion />
        <ShareDiv />
        {/* <ScrollProgress className="top-0" /> */}
        <FetchApiCallClientSide />
        <Modal />
        <div className=" md:hidden" >
          <MajorFilter/>
        </div>
        <div className="both-side-padding !container mx-auto ">
          <MegaSearch />
        </div>
        {children}
        {/* <CompareDrawer/> */}
        <div id="newsLetter"></div>
        <div className="bg-[var(--active-color)]">
          <div className=" py-5 pb-8 both-side-padding !container mx-auto">
            <NewsLetter  />
          </div>
        </div>

        <Footer />
        {/* <FixedIcon/> */}
      </body>
    </html>
  );
}
