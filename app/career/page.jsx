import dynamic from 'next/dynamic';

// Dynamically import components
const CareerJobCard = dynamic(() => import('@/components/CareerJobCard'));
const SignUpCard = dynamic(() => import('./SignUpCard'));

export async function generateMetadata() {
  const frontend_url =
    process.env.NEXT_PUBLIC_FRONTEND_URL || "https://admissionwala.com";
  const default_img = `${frontend_url}/meta_img/default.webp`;
  const url = `${frontend_url}/career`;

  const title = "Careers at AdmissionWala | Join Our Mission-Driven Team";
  const description =
    "Explore exciting career opportunities at AdmissionWala. Join our team and help shape the future of education by guiding students toward better college decisions.";

  // JSON-LD: Job Posting (Example Entry)
  const jsonLdJobExample = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "Education Counselor",
    description:
      "We are looking for an enthusiastic Education Counselor to guide students in choosing the right college and course.",
    datePosted: "2025-04-01",
    employmentType: "Full-time",
    hiringOrganization: {
      "@type": "Organization",
      name: "AdmissionWala",
      sameAs: frontend_url,
      logo: `${frontend_url}/logo.png`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Patna",
        addressRegion: "Bihar",
        addressCountry: "India",
      },
    },
    validThrough: "2025-06-30",
    applicantLocationRequirements: {
      "@type": "Country",
      name: "India",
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
        name: "Career",
        item: url,
      },
    ],
  };

  return {
    title,
    description,
    keywords: [
      "careers at AdmissionWala",
      "education jobs India",
      "work at education startup",
      "job openings AdmissionWala",
      "career in education counseling",
      "join AdmissionWala team",
      "edtech careers",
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
          alt: "Join Careers at AdmissionWala",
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
      "ld-json-job-posting": JSON.stringify(jsonLdJobExample),
      "ld-json-breadcrumb": JSON.stringify(jsonLdBreadcrumb),
    },
  };
}


const jobListings = [
  {
    id: 1,
    title: "Software Engineer",
    companyLogo: "/career/company-logo.png",
    description:
      "We are looking for a passionate software engineer with experience in JavaScript, React, and Node.js to join our team.",
    location: "Patna, Bihar 800001",
    datePosted: "12/04/25",
    salary: "₹15,000 - ₹20,000",
    tags: ["Featured", "FULL_TIME", "Hybrid Work", "2 applicants"],
  },
  {
    id: 2,
    title: "Frontend Developer",
    companyLogo: "/career/company-logo2.png",
    description:
      "Join our frontend team to build amazing UI experiences using React, Tailwind CSS, and Next.js.",
    location: "Delhi, India",
    datePosted: "10/03/25",
    salary: "₹20,000 - ₹30,000",
    tags: ["Remote", "Contract", "Urgent Hiring"],
  },
  {
    id: 3,
    title: "Backend Developer",
    companyLogo: "/career/company-logo3.png",
    description:
      "Seeking a skilled backend developer proficient in Node.js, Express, and MongoDB.",
    location: "Bangalore, Karnataka",
    datePosted: "08/03/25",
    salary: "₹35,000 - ₹50,000",
    tags: ["FULL_TIME", "Work From Office"],
  },
  {
    id: 4,
    title: "UI/UX Designer",
    companyLogo: "/career/company-logo4.png",
    description:
      "Looking for a creative UI/UX designer with experience in Figma, Adobe XD, and Tailwind CSS.",
    location: "Mumbai, Maharashtra",
    datePosted: "05/03/25",
    salary: "₹25,000 - ₹40,000",
    tags: ["Part-Time", "Remote"],
  },
  {
    id: 5,
    title: "Digital Marketing Specialist",
    companyLogo: "/career/company-logo5.png",
    description:
      "We need an expert in SEO, Google Ads, and Social Media Marketing.",
    location: "Kolkata, West Bengal",
    datePosted: "02/03/25",
    salary: "₹30,000 - ₹45,000",
    tags: ["FULL_TIME", "Hybrid Work"],
  },
];

const page = () => {
  return (
    <>
      <div className="h-fit py-5 md:h-[70dvh] md:max-h-[500px] bg-white ">
        <div className="both-side-padding !container mx-auto h-full flex justify-between gap-14 items-center">
          <div className="text-[var(--muted-color)]">
            <h1 className=" text-3xl md:text-4xl text-[var(--active-color)]  lg:text-5xl font-extrabold">
              Job Openings
            </h1>
            <p className="my-1 md:my-2 text-sm md:mt-3 ">
              We are always looking for talented individuals to join our team
              and contribute to our mission. If you&apos;re interested in a
              challenging, creative, and innovative career, please don&apos;t
              hesitate to reach out.
            </p>
            <p className="text-sm">
              Our current openings are listed below, and we encourage you to
              apply early. We are committed to providing a comprehensive and
              thoughtful interview process to help you secure a successful job.
              Please feel free to reach out if you have any questions or need
              more information.
            </p>
          </div>
          <img
            src="/career/hero.png"
            alt="hero"
            className=" hidden md:block object-contain max-h-[80%]"
          />
        </div>
      </div>
      <div className="both-side-padding !container my-5 mx-auto">
        <h2 className=" text-2xl md:text-4xl text-[var(--active-color)] font-bold">
          <span className=" font-extrabold">Featured</span> Jobs
        </h2>
        <div className=" flex my-5 flex-col gap-5">
          {jobListings.map((job, index) => (
            <CareerJobCard key={index} object={job} />
          ))}
        </div>
      </div>
      <div className="my-5 py-5 bg-white">
        <div className="both-side-padding !container mx-auto flex justify-between gap-8 items-start">
          <div>
            <h2 className=" text-2xl  md:text-4xl text-[var(--active-color)] font-bold">
              <span className=" font-extrabold">Work Culture</span> at Admission
              Wala
            </h2>
            <div className=" text-sm text-[var(--muted-color)] mt-3 space-y-2">
              <p>
                At <span className="font-bold">Admission Wala</span>, we are
                pioneers in college counseling, career guidance, and student
                mentorship, helping students make informed decisions about their
                education and future.
              </p>
              <p>
                We are a team of passionate professionals dedicated to providing
                top-notch guidance in college admissions, career planning, and
                educational opportunities. Our work culture is built on
                collaboration, continuous learning, and a commitment to
                excellence.
              </p>
              <p>
                At <span className="font-bold">Admission Wala</span>, we believe
                that every team member brings unique skills and perspectives,
                contributing to a positive and dynamic work environment. Whether
                you&apos;re working in counseling, content creation, digital
                marketing, or student support, we encourage innovation and
                creativity to make education more accessible for students across
                the country.
              </p>
              <p>
                Join us in shaping the future of student success while working
                in a friendly, growth-oriented, and flexible environment! 🚀
              </p>
            </div>
          </div>
          <img
            src="/career/up.png"
            className="w-[500px] hidden md:block object-cover"
            alt="work"
          />
        </div>
      </div>
      <div className="both-side-padding !container mx-auto">
        <div className="my-5">
          <h2 className=" text-2xl md:text-4xl text-[var(--active-color)] font-bold">
            How <span className=" font-extrabold">Admission Wala Works</span>{" "}
            for you
          </h2>
          <div className=" grid md:grid-cols-3 gap-5 md:gap-8 mt-5">
            <SignUpCard />

            <div className=" bg-white rounded-md">
              <img
                src="/career/expert.png"
                className=" size-full object-contain"
                alt="expert"
              />
            </div>
            <div className="bg-white rounded-md">
              <img
                src="/career/success.png"
                className=" size-full object-contain"
                alt="success"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
