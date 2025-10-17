// import FetchApiCallClientSide from "@/components/FetchApiCallClientSide";
// import Footer from "@/components/MajorComponents/Footer";
// import MegaSearch from "@/components/MajorComponents/MegaSearch";
// import NewsLetter from "@/components/MajorComponents/NewsLetter";
// import ShareDiv from "@/components/MajorComponents/ShareDiv";
// import Navbar from "@/components/Navbar";
// import Modal from "@/components/test/Modal";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import "./globals.css";

// import AskQuestion from "@/components/MajorComponents/AskQuestion";
// import CompareDrawer from "@/components/MajorComponents/CompareDrawer";
// import MajorFilter from "@/components/MajorComponents/MajorFilter";
// import ToastManager from "@/components/MajorComponents/ToastManager";
// import TypeWritterLoader from "@/components/TypeWritterLoader";
// import { Toaster } from "@/components/ui/toaster";
// import AddAndEditCollegeModal from "./compare/AddAndEditCollegeModal";

import { Toaster } from "@/components/ui/toaster"; // UI component - keep as static if needed immediately
import dynamic from "next/dynamic";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./globals.css";
import FixedIcon from "@/components/FixedIcon";

// Dynamic Imports
const Navbar = dynamic(() => import("@/components/Navbar"));
const Footer = dynamic(() => import("@/components/MajorComponents/Footer"));
const MegaSearch = dynamic(() =>
  import("@/components/MajorComponents/MegaSearch")
);
const NewsLetter = dynamic(() =>
  import("@/components/MajorComponents/NewsLetter")
);
const ShareDiv = dynamic(() => import("@/components/MajorComponents/ShareDiv"));
const Modal = dynamic(() => import("@/components/test/Modal"));
const AskQuestion = dynamic(() =>
  import("@/components/MajorComponents/AskQuestion")
);
const CompareDrawer = dynamic(() =>
  import("@/components/MajorComponents/CompareDrawer")
);
const MajorFilter = dynamic(() =>
  import("@/components/MajorComponents/MajorFilter")
);

const TypeWritterLoader = dynamic(() =>
  import("@/components/TypeWritterLoader")
);
const AddAndEditCollegeModal = dynamic(() =>
  import("./compare/AddAndEditCollegeModal")
);
const FetchApiCallClientSide = dynamic(() =>
  import("@/components/FetchApiCallClientSide")
);

export async function generateMetadata() {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const default_img = `${frontend_url}/meta_img/default.webp`;

  return {
    title: "AdmissionWala - Find Colleges, Courses, Exams & Admissions",
    description:
      "Explore top colleges, universities, courses, exams, admission updates, and career guidance in India & Abroad. Trusted by students and parents across the country.",
    keywords: [
      "admission wala",
      "college admission",
      "career guidance",
      "study abroad",
      "education portal",
      "top universities",
      "college comparison",
      "entrance exams",
      "scholarships",
      "career counseling",
      "student loan application",
      "study abroad consultants",
      "college application",
      "apply for student loan",
      "career coach",
      "how to apply for student loans",
      "career counseling for students",
      "career guidance for students",
      "career guidance after 12th",
      "career guidance after 10th",
      "study abroad scholarships",
      "mba abroad",
      "career coaching services",
      "admission guidance",
      "apply for college",
      "college admissions counselor",
      "certified career coach",
      "career guidance counselor",
      "degree online admission",
      "study abroad programs",
      "apply for online colleges",
      "study medicine abroad",
      "best career coaches",
      "professional career coach",
      "virtual career counseling",
      "university rankings",
      "top private universities in India",
      "online admission form",
      "top colleges in India",
    ],
    alternates: {
      canonical: frontend_url,
    },
    openGraph: {
      title: "AdmissionWala - One Stop for All Your Admission Needs",
      description:
        "Browse detailed info on colleges, courses, exams, scholarships and more. Compare institutions and kickstart your educational journey with AdmissionWala.",
      url: frontend_url,
      siteName: "AdmissionWala",
      images: [
        {
          url: default_img,
          width: 1200,
          height: 630,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: default_img,
      title: "AdmissionWala - Your Guide to College Admissions", 

      description:
        "Explore colleges, courses, exams & scholarships. Compare and apply easily with AdmissionWala.",
      images: [default_img],
    },
    robots: "index, follow",
    viewport: "width=device-width, initial-scale=1",
    icons: {
      icon: `${frontend_url}/favicon/icon.ico`,
    },
    other: {
      "theme-color": "#ffffff",
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`antialiased !overflow-x-hidden relative !scroll-smooth bg-gradient-to-bl from-[#ececff] to-[#d7f7d7] `}
      >
        <TypeWritterLoader />
        <Navbar />
        <AskQuestion />
        <ShareDiv />
        {/* <ScrollProgress className="top-0" /> */}
        <FetchApiCallClientSide />
        <Modal />
        <div className=" md:hidden">
          <MajorFilter />
        </div>
        <div className="both-side-padding !container mx-auto ">
          <MegaSearch />
        </div>
        {children}

        <CompareDrawer />
        <div id="newsLetter"></div>
        <div className="bg-[var(--active-color)]">
          <div className=" py-5 pb-8 both-side-padding !container mx-auto">
            <NewsLetter />
          </div>
        </div>

        <Footer />
        <FixedIcon/>

        <Toaster />
        <AddAndEditCollegeModal />
      </body>
    </html>
  );
}
