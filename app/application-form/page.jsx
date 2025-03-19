import Testimonial from "@/components/MajorComponents/Testimonial";
import ApplyCollegeSection from "./ApplyCollegeSection";
import AskQuestionSection from "@/components/MajorComponents/AskQuestionSection";
import ExpertSlide from "@/components/MajorComponents/ExpertSlide";
import HowToFill from "./HowToFill";
import TrendingCourses from "@/components/TrendingCourses";
import TrendingExams from "@/components/TrendingExams";
import ApplicationFormSEO from "@/components/seo/ApplicationFormSEO";

// export const metadata = {
//   title: "College Admission Application Form | Admission Wala",
//   description:
//     "Apply for top colleges and universities easily with our online admission application form. Secure your future by submitting your application today.",
//   keywords: [
//     "college admission form",
//     "university application",
//     "online application",
//     "apply for admission",
//     "college admission process",
//     "study abroad",
//     "student application",
//   ],
//   authors: [{ name: "Admission Wala" }],
//   robots: "index, follow",
//   openGraph: {
//     title: "College Admission Application Form | Admission Wala",
//     description:
//       "Apply for top colleges and universities easily with our online admission application form. Secure your future by submitting your application today.",
//     url: "https://www.admissionwala.com/application-form",
//     siteName: "Admission Wala",
//     images: [
//       {
//         url: "https://www.admissionwala.com/images/application-form-banner.jpg",
//         width: 1200,
//         height: 630,
//         alt: "College Admission Application Form Banner",
//       },
//     ],
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "College Admission Application Form | Admission Wala",
//     description:
//       "Apply for top colleges and universities easily with our online admission application form. Secure your future by submitting your application today.",
//     images: ["https://www.admissionwala.com/images/application-form-banner.jpg"],
//   },
//   alternates: {
//     canonical: "https://www.admissionwala.com/application-form",
//   },
// };

const page = () => {
  return (
    <>
<ApplicationFormSEO/>
      <div className="bg-white">
        <div className="both-side-padding py-5  !container mx-auto">
          <div className="flex flex-row-reverse gap-10 justify-between items-center">
            <img
              loading="lazy"
              data-aos="fade-right"
              className="h-[351px] hidden md:block object-cover"
              src="/review/form.png"
              alt="review-hero"
            />
            <div data-aos="fade-left">
              <p className="uppercase font-semibold tracking-[2px] text-[var(--muted-color)]">
                Complete Your Application with Confidence
              </p>
              <h1 className="md:text-5xl text-2xl font-semibold my-3 md:my-5">
                Take the First Step Toward Your Dream College
              </h1>
              <p className="text-sm text-[var(--muted-color)] mt-3">
                Fill out your application with Admission Wala and secure your
                spot at the college of your choice. Our streamlined process
                ensures a hassle-free experience, guiding you every step of the
                way.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="my-5 both-side-padding !container mx-auto ">
        <ApplyCollegeSection />
      </div>
      <AskQuestionSection />
      <div className="my-5 both-side-padding !container mx-auto ">
        <h2 data-aos="fade-right" className="text-xl mb-5   font-bold">
          Our Experts
        </h2>

        <ExpertSlide />
      </div>
      <div className="bg-white my-5">
        <div className="both-side-padding !container mx-auto">
          <h2 data-aos="fade-right" className="text-xl mt-5   font-bold">
            How it Work ?
          </h2>
          <HowToFill />
        </div>
      </div>
      <div className="mb-5 both-side-padding !container mx-auto ">
        <Testimonial />
        <div className="flex my-5 flex-col md:flex-row gap-8 justify-between">
          <div
            data-aos="fade-right"
            className="w-full order-2 bg-white md:order-none border px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingCourses />
          </div>
          <div
            data-aos="fade-left"
            className="w-full order-1 bg-white border px-2 py-4 md:px-4 rounded-lg h-full"
          >
            <TrendingExams />
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
