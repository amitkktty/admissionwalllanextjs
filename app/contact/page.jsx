import dynamic from 'next/dynamic';

// Dynamically import ContactForm
const ContactForm = dynamic(() => import("./ContactForm"));

// Regular imports for other components
import { Mail, Phone } from "lucide-react";
import Link from "next/link";

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/contact`;

  const title = "Contact AdmissionWala | Get Admission Guidance & Support";
  const description =
    "Need help with college admissions? Contact AdmissionWala for expert guidance, course details, application support & counseling.";

  // JSON-LD: LocalBusiness (for trust + local SEO)
  const jsonLdContact = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "AdmissionWala",
    url,
    description,
    telephone: "+91-9876543210",
    email: "support@admissionwala.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Education Lane",
      addressLocality: "Patna",
      addressRegion: "Bihar",
      postalCode: "800001",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9876543210",
      contactType: "Customer Support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.facebook.com/admissionwala",
      "https://www.instagram.com/admissionwala",
      "https://www.linkedin.com/company/admissionwala",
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
        name: "Contact",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "contact admissionwala",
      "college admission help",
      "education counselor India",
      "admission support",
      "college guidance expert",
      "contact education consultant",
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
          alt: "Contact AdmissionWala",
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
      "ld-json-contact": JSON.stringify(jsonLdContact),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}

export default function ContactPage() {
  return (
    <>
      <div className="both-side-padding !container mx-auto">
        <div className=" mx-auto pb-5 pt-10  md:py-10 relative">
          <img
            className=" absolute z-[-1] size-full object-contain left-0 bottom-0"
            src="/Others/contact.png"
            alt="contact-bg"
          />
          <p className=" absolute text-[var(--college-card-bg-color)]  top-2 z-[-1]  text-7xl font-bold uppercase">
            Contact
          </p>
          <h2 className="text-3xl pt-1  text-black font-bold uppercase">
            Contact Us
          </h2>

          <div className=" flex flex-col-reverse md:flex-row justify-between mt-5 gap-5 md:gap-10">
            {/* Contact Details */}
            <div className=" flex-1  bg-[#ffffffde] px-2 py-3 rounded-md ">
              <div className="divide-y space-y-4">
                <div>
                  <h1 class=" text-lg font-semibold">
                    Have a question? Need Some Help? Or Just want to say hello?
                  </h1>
                  <p class="text-[var(--muted-color)]">
                    We would love to hear from you..
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-semibold ">WE ARE LOCATED AT</h2>
                  <p className="text-[var(--muted-color)] uppercase mt-2">
                    Admission wala PRIVATE LIMITED
                  </p>
                  <p className="text-[var(--muted-color)] uppercase">
                    Boring Road , Patna Near Jamuna Apartment 2nd floor
                  </p>
                  <p className="text-[var(--muted-color)]">
                    Patna, Bihar, 800001
                  </p>
                </div>

                <div className="space-y-1 pt-3 text-[var(--active-color)]">
                  <div className="flex items-center hover:underline  space-x-3">
                    <Mail className="size-4" />
                    <Link href={"mailto:support@admissionwala.com"}>
                      support@admissionwala.com
                    </Link>
                  </div>
                  <div className="flex items-center hover:underline  space-x-3">
                    <Phone className=" size-4" />
                    <Link href={"tel:9000000000"}>9000000000</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </div>
      <div className="w-full mb-5 h-[350px] md:h-[400px] ">
        <iframe
          width={"100%"}
          height={"100%"}
          frameborder="0"
          src="https://www.google.com/maps/embed/v1/place?q=shish+technology&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
        ></iframe>
      </div>
    </>
  );
}
