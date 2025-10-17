import dynamic from 'next/dynamic';

// Dynamically import components
// const collegeNews = dynamic(() => import('@/components/collegeNews'));
const SmButton = dynamic(() => import('@/components/SmButton'));
const DetailsTabs = dynamic(() => import('@/components/MajorComponents/DetailsTabs'));
// const collegeBannerStar = dynamic(() => import('../collegeBannerStar'));

const DetailsHeroSectionImageCollage = dynamic(() => import('@/components/MajorComponents/DetailsHeroSectionImageCollage'));
const SocialShare = dynamic(() => import('@/components/MajorComponents/SocialShare'));

// Regular imports for icons and helper functions
import { BsPinFill } from "react-icons/bs";
import { FaBookmark, FaRegStar } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { PiRankingLight } from "react-icons/pi";
import { Download, ExternalLink } from "lucide-react";
import { parseStringIntoArray, removeDoubleQuotes } from "@/app/helperFuncions";
import { notFound } from "next/navigation";
import CollegeDetailsTabContent from '../CollegeDetailsTabContent';


// export async function generateMetadata({ params }) {
//   const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
//   const default_img = `${frontend_url}/meta_img/default.webp`;

//   // Extract ID from slug
//   const id_slug = params.college_key.split("-")[0];
//   const slug = params.college_key;
//   const url = `${frontend_url}/colleges/${slug}`;

//   const res = await fetch(
//     `${frontend_url}/api/seo/data?table=tbl_college&${isNaN(id_slug) ? `slug=${slug}` : `id=${id_slug}`}`,
//     {
//       cache: "no-store",
//     }
//   );

//   if (!res.ok) {
//     return {
//       title: "College Not Found",
//       description: "Sorry, we couldn't find that college.",
//     };
//   }

//   const data = await res.json();
//   const seo = data.data || {};

//   const title =
//     seo.title || seo.meta_title || "College Details | AdmissionWala";
//   const description =
//     seo.description ||
//     seo.meta_description ||
//     "Explore college admission, fees, ranking and more.";
//   const image = seo.og_image || default_img;

//   // JSON-LD Structured Data
//   const jsonLdCollege = {
//     "@context": "https://schema.org",
//     "@type": "CollegeOrUniversity",
//     name: title,
//     url: url,
//     description: description,
//     address: {
//       "@type": "PostalAddress",
//       addressLocality: "Patna",
//       addressRegion: "Bihar",
//       addressCountry: "India",
//     },
//     foundingDate: "2008",
//     sameAs: [
//       "https://en.wikipedia.org/wiki/IIT_Patna",
//       "https://www.iitp.ac.in/",
//     ],
//   };

//   const jsonLdBreadcrumb = {
//     "@context": "https://schema.org",
//     "@type": "BreadcrumbList",
//     itemListElement: [
//       {
//         "@type": "ListItem",
//         position: 1,
//         name: "Home",
//         item: `${frontend_url}`,
//       },
//       {
//         "@type": "ListItem",
//         position: 2,
//         name: "Colleges",
//         item: `${frontend_url}/colleges`,
//       },
//       {
//         "@type": "ListItem",
//         position: 3,
//         name: title,
//         item: url,
//       },
//     ],
//   };

//   return {
//     title,
//     description,
//     keywords: seo.meta_keyword?.split(",") || [],
//     alternates: {
//       canonical: url,
//     },
//     openGraph: {
//       title: seo.og_title || title,
//       description: seo.og_description || description,
//       url,
//       siteName: "AdmissionWala",
//       images: [
//         {
//           url: image,
//           width: 1200,
//           height: 630,
//         },
//       ],
//       locale: "en_US",
//       type: "website",
//     },
//     twitter: {
//       card: seo.og_image || default_img,
//       title: seo.og_title || title,
//       description: seo.og_description || description,
//       images: [image],
//     },
//     other: {
//       "ld-json-college": JSON.stringify(jsonLdCollege),
//       "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
//     },
//   };
// }

const college = async ({ params, searchParams }) => {
  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  function addSpacesBetweenWords(text) {
    if (!text) return "";
    if (text === "CourseFee" || text === "HostelCampus")
      return text.replace(/([a-z])([A-Z])/g, "$1 & $2");

    return text.replace(/([a-z])([A-Z])/g, "$1 $2");
  }

  const active = addSpacesBetweenWords(searchParams.active);
  
  const slug = params.college_key;
  const id_slug = slug.split("-")[0];
  let college_id = null;
  if (!isNaN(id_slug)) { 
     college_id = parseInt(id_slug);
  } else {
    // const res_id = await fetch(
    //   `${frontend_url}/api/find-id-from-slug?table=tbl_college&slugColumn=slug&slugValue=${slug}`,
    //   {
    //     cache: "no-store",
    //   }
    // );
    // const res_id_data = await res_id.json();
    // college_id = res_id_data.id;
  
  }

  

  // if (!college_id) {
  //   return notFound();
  // }





  async function fetchCollegeData(key) {
    try {
      const full_url = `https://apna-api.admissionwala.com/api/college/details/${key}`;

      const response = await fetch(full_url, { method: "GET" });
     

      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();

      return data?.data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }

  async function fetchNewsData(key) {
    try {
      const full_url = `https://api.admissionwala.com/api/college-course-exam-category-news?college_id=${key}`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college news. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data.data.data || data.data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  async function fetchFaqData(key) {
    try {
      const full_url = `https://api.admissionwala.com/api/college-course-exam-faq??college_id=${key}`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college news. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }

  const collegeData = await fetchCollegeData(slug);
  // const newsData = await fetchNewsData(college_id);
  // const faqData = await fetchFaqData(college_id);

  const newsData = [];
  const faqData = [];

  console.log("collegeData", collegeData);

  // Validate college data exists
  // if (!collegeData || !collegeData.college_name) {
  //   return notFound();
  // }

  const categories = [
    "Admissions",
    "Placements",
    "Academics",
    "Research",
    "Events",
    "Infrastructure",
    "Hostel Life",
    "Scholarships",
    "Alumni",
    "Collaborations",
    "Extracurricular Activities",
    "Workshops",
    "Rankings",
    "Achievements",
    "Innovations",
  ];
  const collegeTabs = [
    "Info",
    "Course & Fee",
    "Review",
    "Gallery",
    "Admissions",
    "Placement",
    // "Cutoff",
    "Faculty",
    "Hostel & Campus",
    "Scholarship",
  ];
  const id = "collegeDisplayPage";

  // Safe data extraction with fallbacks
  const safeCollegeData = {
    banner: collegeData?.banner || "/Banner-img/default-college-banner.png",
    gallery: Array.isArray(collegeData?.gallery) ? collegeData.gallery : [],
    college_name: collegeData?.college_name || "College",
    city_name: collegeData?.city_name || "N/A",
    approved_by: collegeData?.approved_by || "N/A",
    established_year: collegeData?.established_year || "N/A",
    type_of_college: collegeData?.type_of_college || "N/A",
    display_rank: collegeData?.display_rank || "",
    rating: collegeData?.rating || null,
  };

  const bannerImg = removeDoubleQuotes(safeCollegeData.banner);
  const galleryImgs = safeCollegeData.gallery.filter(
    (img) => img && typeof img === "string" && img.trim() !== ""
  );

  const heroSectionImages = [
    ...(bannerImg ? [bannerImg] : []),
    ...galleryImgs,
  ].filter((img) => img !== null && img !== undefined && img !== "");

  
  return (
    <>
      <div className="h-[250px] md:h-[351px]  flex items-center md:flex-none md:items-start  relative">
        <img
          src={
            // image_url + bannerImg
            bannerImg
          }
          alt="banner"
          className=" absolute top-0 left-0 size-full object-cover"
          loading="lazy"
        />
        <div className=" bg-[#190e58ab] absolute top-0 left-0 size-full object-cover">
          <div className=" both-side-padding !container mx-auto flex h-full justify-between text-white items-center">
            <div className=" ">
              <h1 className="md:text-5xl text-2xl  font-bold ">
                {removeDoubleQuotes(safeCollegeData.college_name)} : Admission 2025
              </h1>
              <p className="flex flex-wrap mt-2 -mb-3 md:mb-0 md:flex-nowrap gap-1 text-xs md:gap-3  text-white md:mt-3">
                {safeCollegeData.city_name !== "N/A" && (
                  <span className="flex gap-1 items-center">
                    <FaLocationDot />{" "}
                    {removeDoubleQuotes(safeCollegeData.city_name)}
                  </span>
                )}
                {safeCollegeData.approved_by !== "N/A" && (
                  <span className="flex gap-1 items-center">
                    <FaBookmark />{" "}
                    {removeDoubleQuotes(safeCollegeData.approved_by)}
                  </span>
                )}
                {safeCollegeData.established_year !== "N/A" && (
                  <span className="flex gap-1 items-center">
                    <BsPinFill />{" "}
                    {removeDoubleQuotes(safeCollegeData.established_year)}
                  </span>
                )}
                {safeCollegeData.type_of_college !== "N/A" && (
                  <span className="flex gap-1 items-center">
                    <FaRegStar />{" "}
                    {removeDoubleQuotes(safeCollegeData.type_of_college)}
                  </span>
                )}
                {safeCollegeData.display_rank && (
                  <span className="flex gap-1 items-center">
                    <PiRankingLight /> Ranked{" "}
                    {removeDoubleQuotes(safeCollegeData.display_rank)}{" "}
                    B. Tech by The Teek 2025
                  </span>
                )}
              </p>

              {safeCollegeData.rating && (
                <collegeBannerStar
                  object={parseInt(safeCollegeData.rating)}
                />
              )}

              {collegeData?.reviews?.length > 0 && (
                <p className=" capitalize font-semibold text-md mt-1">
                  {collegeData.reviews.length}{" "}
                  reviews
                </p>
              )}
            </div>
            <DetailsHeroSectionImageCollage
              data={heroSectionImages}
              className={"hidden md:block"}
            />
          </div>
        </div>
      </div>
      <div id={id}></div>
      <DetailsTabs object={collegeTabs} active={active} id={id} />
      

      <div className=" both-side-padding overflow-visible !container mx-auto gap-5 flex flex-col md:flex-row mt-3 ">
        <div className="flex-1 md:max-w-[65%] lg:max-w-[72%] pb-6  rounded-lg">
          <CollegeDetailsTabContent
            collegeData={collegeData}
            faqData={faqData}
          />
        </div>
        <div className=" md:w-[35%] lg:w-[28%] no-print">
          <div className="bg-white  p-2 pb-3 rounded-md mb-5">
            <h3 className="text-lg font-semibold pb-3">
              Is this college the right fit for you?
            </h3>
            <div className="flex gap-2 whitespace-nowrap justify-between">
              <button className="flex gap-2 py-2 px-4 bg-[var(--dark-green-color)] hover:ring-2 ring-[var(--dark-green-color)] border border-white text-white rounded-full transition-all duration-200 ease-in-out">
                Apply Now <ExternalLink className="size-5" />
              </button>
              <button className="flex  gap-2 py-2 px-4 bg-[var(--active-color)] hover:ring-2 ring-[var(--active-color)] border border-white text-white rounded-full transition-all duration-200 ease-in-out">
                <Download className="size-5" /> Get Brochure
              </button>
            </div>
          </div>
          <div className="bg-white py-3 px-2 rounded-md mb-5">
            <h3 className="text-lg font-semibold pb-3">
              Share on Social Media
            </h3>
            <SocialShare isBig text="Here is the college to see you" />
          </div>
          <div className=" md:h-full space-y-5 md:max-h-[calc(100vh-125px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[125px] md:z-10">
            {newsData?.latest?.length > 0 && (
              <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
                <h3 className="text-lg  font-bold px-2">Latest News</h3>
                <collegeNews object={newsData.latest} />
              </div>
            )}
            {newsData?.trending?.length > 0 && (
              <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
                <h3 className="text-lg  font-bold px-2">Trending News</h3>
                <collegeNews object={newsData.trending} />
              </div>
            )}
            {newsData?.popular?.length > 0 && (
              <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
                <h3 className="text-lg  font-bold px-2">Popular News</h3>
                <collegeNews object={newsData.popular} />
              </div>
            )}

            <div className=" py-3 rounded-lg bg-[var(--college-card-bg-color)]">
              <h3 className="text-lg  font-bold px-2">Categories</h3>
              <div
                data-aos="fade-up"
                className="flex  gap-2 px-2 flex-wrap mt-2"
              >
                {categories.map((category, index) => (
                  <SmButton key={index} object={category} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default college;
