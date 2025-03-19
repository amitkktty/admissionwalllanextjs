
import ApplySEO from "@/components/seo/ApplySEO";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useEffect } from "react";




// export const metadata = {
//   title: "College Admission Application Form | Admission Wala",
//   description:
//     "Apply for top colleges and universities easily with our online admission application form. Secure your future by submitting your application today.",
//   robots: "index, follow",
//   openGraph: {
//     title: "College Admission Application Form | Admission Wala",
//     description:
//       "Apply for top colleges and universities easily with our online admission application form. Secure your future by submitting your application today.",
//     url: "https://www.admissionwala.com/application-form",
//     siteName: "Admission Wala",
//     images: [
//       {
//         url: "https://www.admissionwala.com/images/application-form-banner.jpg",
//         width: 1200,
//         height: 630,
//         alt: "College Admission Application Form Banner",
//       },
//     ],
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "College Admission Application Form | Admission Wala",
//     description:
//       "Apply for top colleges and universities easily with our online admission application form. Secure your future by submitting your application today.",
//     images: ["https://www.admissionwala.com/images/application-form-banner.jpg"],
//   },
//   alternates: {
//     canonical: "https://www.admissionwala.com/application-form",
//   },
// };


const Page = () => {
  // const router = useRouter();
  // const searchParams = useSearchParams();
  // const id = searchParams.get("id");

  // useEffect(() => {
  //   if (!id) {
  //     router.replace("/application-form");
  //   }
  // }, [id, router]);

  return (
    <>
   <ApplySEO/>
      <div>apply</div>
    </>
  );
};

export default Page;
