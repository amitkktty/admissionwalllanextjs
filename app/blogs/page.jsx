import BlogCardFilled from "@/components/CombinedDetails/BlogCardFilled";
import SetFilterPageName from "@/components/Common/SetFilterPageName";
import AskQuestionSection from "@/components/MajorComponents/AskQuestionSection";
import MajorFilter from "@/components/MajorComponents/MajorFilter";
import News from "@/components/MajorComponents/News";
import ShortFilter from "@/components/MajorComponents/ShortFilter";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";
import dynamic from "next/dynamic";

// Dynamically import BlogPage

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/blogs`;

  const title = "Latest Education & Admission News | AdmissionWala Blog";
  const description =
    "Stay updated with the latest education news, college admission updates, exam tips, and career guidance on the AdmissionWala blog. Your guide to academic success.";

  // JSON-LD: CollectionPage for Blogs
  const jsonLdBlogCollection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AdmissionWala Blog",
    url: url,
    description: description,
    about: {
      "@type": "Thing",
      name: "Education, College Admissions, Exam Tips",
    },
    isPartOf: {
      "@type": "WebSite",
      name: "AdmissionWala",
      url: frontend_url,
    },
  };

  // JSON-LD: Breadcrumb
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: frontend_url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "education blog",
      "college admission news",
      "career guidance articles",
      "latest education updates",
      "exam tips",
      "admissionwala blog",
      "college life",
      "study abroad news",
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "AdmissionWala",
      images: [
        {
          url: default_img,
          width: 1200,
          height: 630,
          alt: "AdmissionWala Blog - Education & Admission Updates",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: default_img,
      title,
      description,
      images: [default_img],
      site: "@admissionwala",
    },
    other: {
      "ld-json-blog-collection": JSON.stringify(jsonLdBlogCollection),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const page = ({ searchParams }) => {
  
  return (
    <>
      <div className="bg-[var(--active-color)] ">
        <div className=" both-side-padding !container mx-auto ">
          <div className="flex flex-col py-5 md:py-0 md:flex-row md:justify-between h-full items-center text-white gap-3">
            <h1 className="md:text-[27px] text-[20px] font-raleway font-bold">
              Our Blogs
            </h1>
            <div className="hidden md:block">
              <img
                loading="lazy"
                src="/Others/exam.png"
                alt="blogs listing"
                className="h-[150px]"
              />
            </div>
          </div>
        </div>
      </div>
    
      <div
        data-aos="fade-up"
        className="sticky md:hidden top-[62px] z-10 bg-white shadow-md"
      >
        <ShortFilter />
      </div>

      <div className="both-side-padding overflow-visible !container mx-auto">
        <div className="flex md:gap-5">
          <div className=" h-full md:max-h-[calc(100vh-93px)] overflow-hidden  pt-3 sticky top-[93px] z-10 md:w-[30%]  lg:w-[25%]">
            <MajorFilter />
            <SetFilterPageName pageName={"blog"} searchParams={searchParams} />
          </div>
          <div className="pt-1 flex-1">
            <BlogCardFilled />
          </div>
        </div>
      </div>

      <div className="both-side-padding !container mx-auto">
        <div className="py-4 flex flex-col md:flex-row items-center justify-between my-5 px-2 rounded-lg bg-[var(--college-card-bg-color)]">
          <div>
            <h3 className="text-lg font-semibold">
              JEE Main 2024 Rank Predictor
            </h3>
            <p className="text-sm text-[var(--muted-color)]">
              Predict your JEE Main 2024 Rank based on JEE Main Percentile by
              using JEE Main 2024 Rank Predictor.
            </p>
          </div>
          <button className=" mt-3 whitespace-nowrap bg-[var(--h-bg-color)] text-white py-3 px-5 hover:shadow-lg hover:shadow-[var(--active-color)] rounded-lg font-raleway font-semibold text-xs  border-[1px] border-white transition-all duration-200 ease-in ">
            Predict Now
          </button>
        </div>
      </div>

      <AskQuestionSection />
      <div className=" mt-5 both-side-padding !container mx-auto">
      <div className="flex mb-5 flex-col md:flex-row gap-8 justify-between">
          <div className="w-full order-2 md:order-none bg-white border px-2 py-4 md:px-4 rounded-lg h-full">
            <TrendingCourses />
          </div>
          <div className="w-full order-1 border px-2 bg-white py-4 md:px-4 rounded-lg h-full">
            <TrendingExams />
          </div>
        </div>
        <h2 className="text-lg mb-5 font-raleway font-bold">Latest News</h2>
        <News />
       
      </div>
    </>
  );
};

export default page;
