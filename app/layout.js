import FetchApiCallClientSide from "@/components/FetchApiCallClientSide";
import Footer from "@/components/MajorComponents/Footer";
import MegaSearch from "@/components/MajorComponents/MegaSearch";
import NewsLetter from "@/components/MajorComponents/NewsLetter";
import ShareDiv from "@/components/MajorComponents/ShareDiv";
import Navbar from "@/components/Navbar";
import Modal from "@/components/test/Modal";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./globals.css";

import AskQuestion from "@/components/MajorComponents/AskQuestion";
import CompareDrawer from "@/components/MajorComponents/CompareDrawer";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import ToastManager from "@/components/MajorComponents/ToastManager";
import TypeWritterLoader from "@/components/TypeWritterLoader";
import { Toaster } from "@/components/ui/toaster";
import AddAndEditCollegeModal from "./compare/AddAndEditCollegeModal";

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
        {/* <FixedIcon/> */}
        <ToastManager />
        <Toaster />
        <AddAndEditCollegeModal />
      </body>
    </html>
  );
}
