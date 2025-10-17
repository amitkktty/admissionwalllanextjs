import Link from "next/link";
export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/disclaimer`;

  const title = "Disclaimer | AdmissionWala";
  const description =
    "Review the disclaimer for AdmissionWala to understand the limitations of liability, accuracy of information, and third-party affiliations presented on our platform.";

  // JSON-LD: WebPage for Disclaimer
  const jsonLdDisclaimer = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Disclaimer",
    url: url,
    description: description,
    isPartOf: {
      "@type": "WebSite",
      name: "AdmissionWala",
      url: frontend_url,
    },
    mainEntity: {
      "@type": "Organization",
      name: "AdmissionWala",
      url: frontend_url,
      logo: {
        "@type": "ImageObject",
        url: `${frontend_url}/logo.png`,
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
        name: "Disclaimer",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "AdmissionWala disclaimer",
      "information accuracy",
      "third-party responsibility",
      "educational platform disclaimer",
      "AdmissionWala liability terms",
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
          alt: "Disclaimer - AdmissionWala",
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
      "ld-json-disclaimer": JSON.stringify(jsonLdDisclaimer),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

const page = () => {
  return (
    <>

      <div className="bg-[var(--active-color)] h-[170px]">
        <div className="both-side-padding !container mx-auto">
          <img
            loading="lazy"
            className=" float-end size-[250px] hidden  md:block mt-[20px] "
            src="/Others/policy.png"
            alt="policy"
          />
          <h1 className="text-2xl mt-[125px]  font-bold text-white">
            Disclaimer !
          </h1>
        </div>
      </div>

      <div className="both-side-padding overflow-y-visible !container mx-auto">
        <img
          loading="lazy"
          className=" float-end size-[250px] hidden md:block opacity-0 -mt-[150px]"
          src="/Others/policy.png"
          alt="policy"
        />
        <div className=" bg-white py-3 md:px-3 px-2 rounded-md mb-5 text-sm text-[var(--muted-color)]">
          <h2 className=" text-lg font-semibold text-black ">
            WEBSITE DISCLAIMER
          </h2>
          <p>
            The information provided by Admission Wala (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) on
            <Link
              href={"/"}
              className="text-[var(--active-color)] underline hover:font-semibold whitespace-nowrap"
            >
              https://admissionwala.com/
            </Link>{" "}
            (the &quot;Site&quot;) is for general informational purposes only. All
            information on the Site is provided in good faith, however, we make
            no representation or warranty of any kind, express or implied,
            regarding the accuracy, adequacy, validity, reliability,
            availability, or completeness of any information on the Site.
          </p>
          <p className="my-1 text-black">
            UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY
            LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE
            SITE OR RELIANCE ON ANY INFORMATION PROVIDED ON THE SITE.
          </p>
          <p className="my-1 text-black">
            YOUR USE OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE
            SITE IS SOLELY AT YOUR OWN RISK.
          </p>
          <h2 className=" text-lg font-semibold text-black mt-5 ">
            EXTERNAL LINKS DISCLAIMER
          </h2>
          <p>
            The Site may contain (or you may be sent through the Site) links to
            other websites or content belonging to or originating from third
            parties or links to websites and features in banners or other
            advertising. Such external links are not investigated, monitored, or
            checked for accuracy, adequacy, validity, reliability, availability,
            or completeness by us.
          </p>
          <p className="my-1 text-black">
            WE DO NOT WARRANT, ENDORSE, GUARANTEE, OR ASSUME RESPONSIBILITY FOR
            THE ACCURACY OR RELIABILITY OF ANY INFORMATION OFFERED BY
            THIRD-PARTY WEBSITES LINKED THROUGH THE SITE OR ANY WEBSITE OR
            FEATURE LINKED IN ANY BANNER OR OTHER ADVERTISING. WE WILL NOT BE A
            PARTY TO OR IN ANY WAY BE RESPONSIBLE FOR MONITORING ANY TRANSACTION
            BETWEEN YOU AND THIRD-PARTY PROVIDERS OF PRODUCTS OR SERVICES.
          </p>
          <h2 className=" text-lg font-semibold text-black mt-5 ">
            PROFESSIONAL DISCLAIMER
          </h2>
          <p>
            The Site cannot and does not contain education advice. The education
            information is provided for general informational and educational
            purposes only and is not a substitute for professional advice.
            Accordingly, before taking any actions based upon such information,
            we encourage you to consult with the appropriate professionals. We
            do not provide any kind of education advice.
          </p>
          <p className="my-1 text-black">
            THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THE SITE IS
            SOLELY AT YOUR OWN RISK.
          </p>
          <h2 className=" text-lg font-semibold text-black mt-5 ">
            TESTIMONIALS DISCLAIMER
          </h2>

          <p>
            The Site may contain testimonials by users of our products and/or
            services. These testimonials reflect the real-life experiences and
            opinions of such users.{" "}
          </p>
          <p>
            However, the experiences are personal to those particular users, and
            may not necessarily be representative of all users of our products
            and/or services. We do not claim, and you should not assume, that
            all users will have the same experiences.
          </p>
          <h2 className=" text-lg font-semibold text-black mt-5 ">
            YOUR INDIVIDUAL RESULTS MAY VARY.
          </h2>
          <p>
            The testimonials on the Site are submitted in various forms such as
            text, audio and/or video, and are reviewed by us before being
            posted. They appear on the Site verbatim as given by the users,
            except for the correction of grammar or typing errors. Some
            testimonials may have been shortened for the sake of brevity where
            the full testimonial contained extraneous information not relevant
            to the general public.
          </p>
          <p>
            The views and opinions contained in the testimonials belong solely
            to the individual user and do not reflect our views and opinions. We
            are not affiliated with users who provide testimonials, and users
            are not paid or otherwise compensated for their testimonials.
          </p>
        </div>
      </div>
    </>
  );
};

export default page;
