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
import Head from "next/head";


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Admission wala",
  description: "Your Dream College, At Your One Click! ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
          <meta name="description" content="Your Dream College, At Your One Click!" />
          <title>Admission Wala</title>
          <link rel="icon" href="/Logo/fab.png" />
        </Head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased !overflow-x-hidden `}
      >
        <Navbar />
        <ShareDiv/>
        {/* <ScrollProgress className="top-0" /> */}
        <FetchApiCallClientSide/>
        <div className="both-side-padding !container mx-auto ">
          <MegaSearch />
        </div>
        {children}
{/* <CompareDrawer/> */}
        <div className="bg-[var(--active-color)]">
          <div className=" py-5 pb-8 both-side-padding !container mx-auto">
            <NewsLetter />
          </div>
        </div>
        <Footer />
      </body>
    </html>
  );
}
