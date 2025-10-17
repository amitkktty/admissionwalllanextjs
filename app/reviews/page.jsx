import dynamic from 'next/dynamic';

// Dynamically import TestimonialPage
const TestimonialPage = dynamic(() => import("./TestimonialPage"))

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/reviews`;

  const title = "College & Course Reviews | AdmissionWala";
  const description =
    "Read genuine reviews from students about colleges, courses, and admissions. Find out what students have to say about their experiences and make informed decisions.";

  // JSON-LD: Reviews schema (using ReviewPage schema)
  const jsonLdReviews = {
    "@context": "https://schema.org",
    "@type": "ReviewPage",
    name: title,
    url,
    description,
    mainEntity: {
      "@type": "ItemList",
      name: "College and Course Reviews",
      itemListElement: [
        // Sample reviews - dynamic data can be added for each colleges/course review
        {
          "@type": "ListItem",
          position: 1,
          name: "IIT Bombay Review",
          item: `${frontend_url}/reviews/iit-bombay`,
          review: {
            "@type": "Review",
            reviewRating: {
              "@type": "Rating",
              ratingValue: 4.5,
              bestRating: 5,
            },
            author: {
              "@type": "Person",
              name: "Student A",
            },
            reviewBody:
              "IIT Bombay is an excellent institution with top-notch faculty and research facilities. The campus is beautiful, and the opportunities are endless.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Delhi University Review",
          item: `${frontend_url}/reviews/delhi-university`,
          review: {
            "@type": "Review",
            reviewRating: {
              "@type": "Rating",
              ratingValue: 4.2,
              bestRating: 5,
            },
            author: {
              "@type": "Person",
              name: "Student B",
            },
            reviewBody:
              "Delhi University offers a wide variety of courses and has a great social scene. However, the infrastructure could use some improvement.",
          },
        },
      ],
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
        name: "Reviews",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "college reviews",
      "course reviews",
      "student feedback",
      "university reviews",
      "best colleges in India",
      "college experiences",
      "student ratings",
      "review college courses",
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
          alt: "College and Course Reviews - AdmissionWala",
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
      "ld-json-reviews": JSON.stringify(jsonLdReviews),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const page = () => {
  return (
    <>
      <TestimonialPage />
    </>
  );
};

export default page;
