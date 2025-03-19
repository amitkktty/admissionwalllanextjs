import Head from "next/head";
// import Script from "next/script";

const AboutSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "About Us | Admission Wala - Best College Admission Guidance";
  const pageDescription =
    "Admission Wala is India's leading college admission guidance platform, providing expert counseling for students to choose the best universities, courses, and career paths.";
  const pageURL = "https://www.admissionwala.com/about";
  const pageImage = "https://www.admissionwala.com/images/about-banner.jpg";

  return (
    <>
      <Head>
        {/* ✅ Essential SEO Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="about Admission Wala, college admission guidance, university counseling, career advisory, education consultancy" />
        <meta name="author" content={siteName} />
        <meta name="robots" content="index, follow" />

        {/* ✅ Open Graph Meta Tags (For Facebook, LinkedIn) */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={pageImage} />
        <meta property="og:url" content={pageURL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={siteName} />

        {/* ✅ Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />

        {/* ✅ Canonical URL */}
        <link rel="canonical" href={pageURL} />
      </Head>

      {/* ✅ Organization Schema (Google Structured Data) */}
      {/* <Script type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": siteName,
          "url": pageURL,
          "logo": "https://www.admissionwala.com/logo.png",
          "description": pageDescription,
          "sameAs": [
            "https://www.facebook.com/admissionwala",
            "https://www.twitter.com/admissionwala",
            "https://www.linkedin.com/company/admissionwala"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91 9876543210",
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": "English, Hindi"
          }
        })}
      </Script> */}

      {/* ✅ Breadcrumb Schema for SEO */}
      {/* <Script type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "About Us", "item": pageURL }
          ]
        })}
      </Script> */}
    </>
  );
};

export default AboutSEO;
