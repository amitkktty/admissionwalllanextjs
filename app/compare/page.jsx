import dynamic from 'next/dynamic';

// Dynamically import MainLogic
const MainLogic = dynamic(() => import("./MainLogic"));



export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/compare`;

  const title = "Compare Colleges in India | Fees, Ranking, Courses & Placement";
  const description =
    "Compare top colleges in India side-by-side by fees, placements, rankings, infrastructure, and courses. Make informed admission decisions with AdmissionWala.";

  // JSON-LD: WebPage with a custom purpose
  const jsonLdComparePage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url,
    description,
    mainEntity: {
      "@type": "EducationalOccupationalProgram",
      name: "College Comparison",
      educationalProgramMode: "Full-time",
      provider: {
        "@type": "CollegeOrUniversity",
        name: "Various Colleges in India",
      },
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
        name: "Compare Colleges",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "compare colleges",
      "college comparison India",
      "compare engineering colleges",
      "college fees comparison",
      "placement comparison colleges",
      "AdmissionWala compare tool",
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
          alt: "Compare Colleges in India - AdmissionWala",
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
      "ld-json-compare-page": JSON.stringify(jsonLdComparePage),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}





const page = () => {
  return (
    <>
      <MainLogic/>
    </>
  )
}

export default page
