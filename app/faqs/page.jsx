import dynamic from 'next/dynamic';

// Dynamically import Faq component
const Faq = dynamic(() => import("./Faq"));

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/faqs`;

  const title = "Frequently Asked Questions | AdmissionWala";
  const description =
    "Find answers to common questions related to college admissions, courses, entrance exams, and more. Get the help you need with AdmissionWala's FAQs.";

  // JSON-LD: FAQ schema
  const jsonLdFAQ = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is AdmissionWala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "AdmissionWala is an education platform that helps students explore, compare, and apply to top colleges, universities, and courses in India.",
        },
      },
      {
        "@type": "Question",
        name: "How can I apply to colleges using AdmissionWala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can search for colleges, view their details, and apply directly through our platform by following the application process outlined on the college page.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a fee to use AdmissionWala?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, AdmissionWala is completely free for students to explore colleges, courses, and apply online.",
        },
      },
      {
        "@type": "Question",
        name: "How do I find the best colleges for my course?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can use our search filters to find the best colleges by course, location, fees, ranking, and more. We provide detailed college profiles with all the necessary information.",
        },
      },
    ],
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
        name: "FAQs",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "admission FAQs",
      "college admission questions",
      "common college queries",
      "frequently asked questions",
      "admissions help",
      "college comparison",
      "FAQ about courses",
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
          alt: "Frequently Asked Questions - AdmissionWala",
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
      "ld-json-faqs": JSON.stringify(jsonLdFAQ),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const page = ({searchParams }) => {
  return (
    <>
    <Faq searchParams={searchParams}/>
    </>
  )
}

export default page