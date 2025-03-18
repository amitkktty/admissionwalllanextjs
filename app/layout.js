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
import DefaultSEO from "@/components/seo/DefaultSEO";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <DefaultSEO/>
      <body className={`antialiased !overflow-x-hidden relative select-none bg-gradient-to-bl from-[#ececff] to-[#d7f7d7] `}>
        <TypeWritterLoader/>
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
