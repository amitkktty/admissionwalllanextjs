import Head from "next/head";

const ApplicationFormSEO = () => {
  const siteName = "Admission Wala";
  const pageTitle = "College Admission Application Form | Admission Wala";
  const pageDescription =
    "Apply for top colleges and universities easily with our online admission application form. Secure your future by submitting your application today.";
  const pageURL = "https://www.admissionwala.com/application-form";
  const pageImage = "https://www.admissionwala.com/images/application-form-banner.jpg";

  return (
    <Head>
      {/* ✅ Essential SEO Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content="college admission form, university application, online application, apply for admission, college admission process, study abroad, student application" />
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

      {/* ✅ Structured Data (Application Form Schema) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": pageTitle,
          "url": pageURL,
          "description": pageDescription,
          "image": pageImage,
          "publisher": {
            "@type": "Organization",
            "name": siteName,
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.admissionwala.com/logo.png"
            }
          },
          "mainEntity": {
            "@type": "Form",
            "name": "College Admission Application Form",
            "description": "Submit your online application form for admission to top universities and colleges.",
            "url": pageURL,
            "identifier": "application-form"
          }
        })}
      </script>

      {/* ✅ Breadcrumb Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.admissionwala.com" },
            { "@type": "ListItem", "position": 2, "name": "Application Form", "item": pageURL }
          ]
        })}
      </script>
    </Head>
  );
};

export default ApplicationFormSEO;
