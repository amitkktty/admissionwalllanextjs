import dynamic from "next/dynamic";

// Dynamically import BlogPage
const BlogPage = dynamic(() => import("./BlogPage"));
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
  const selectedCategory = searchParams?.category || "";
  const selectedStream = searchParams?.stream || "";
  return (
    <>
      <BlogPage
        selectedCategory={selectedCategory}
        selectedStream={selectedStream}
      />
    </>
  );
};

export default page;
