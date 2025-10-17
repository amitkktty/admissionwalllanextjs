import dynamic from 'next/dynamic';

// Dynamically import components without loading state
const AskQuestionSection = dynamic(() => import('@/components/MajorComponents/AskQuestionSection'));
const ExpertSlide = dynamic(() => import('@/components/MajorComponents/ExpertSlide'));
const Testimonial = dynamic(() => import('@/components/MajorComponents/Testimonial'));
const TrendingCourses = dynamic(() => import('@/components/TrendingCourses'));
const TrendingExams = dynamic(() => import('@/components/TrendingExams'));
const ApplyCollegeSection = dynamic(() => import('./ApplyCollegeSection'));
const HowToFill = dynamic(() => import('./HowToFill'));

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/application-form`;

  const title = "Apply to Top Colleges in India | AdmissionWala Application Form";
  const description =
    "Fill out the AdmissionWala application form to apply to top colleges and universities in India. Get expert admission support and counseling for your dream course.";

  // JSON-LD: WebPage (Application Form)
  const jsonLdWebPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: url,
    description: description,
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
        name: "Apply Now",
        item: url,
      },
    ],
  };

  // JSON-LD: FAQ for form-related questions
  const jsonLdFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is the application form free on AdmissionWala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, filling the application form on AdmissionWala is completely free for students.",
        },
      },
      {
        "@type": "Question",
        name: "Which colleges can I apply to using this form?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can apply to a wide range of verified colleges across India through AdmissionWala's partner network.",
        },
      },
      {
        "@type": "Question",
        name: "What happens after I submit the form?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "After submission, our counselors will contact you to guide you through the next steps including document verification and college options.",
        },
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "college application form",
      "apply to colleges in India",
      "admission form 2025",
      "online college application",
      "AdmissionWala application",
      "free application form",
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
          alt: "AdmissionWala Application Form - Apply Now",
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card:  default_img,
      title,
      description,
      images: [default_img],
      site: "@admissionwala",
    },
    other: {
      "ld-json-webpage": JSON.stringify(jsonLdWebPage),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
      "ld-json-faq": JSON.stringify(jsonLdFAQ),
    },
  };
}

const page = () => {
  return (
    <>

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
