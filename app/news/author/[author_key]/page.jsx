import dynamic from 'next/dynamic';

// Dynamically import AuthorPageArticles
const AuthorPageArticles = dynamic(() => import("@/components/MajorComponents/AuthorPageArticles"));


const page = () => {
  return (
    <>

      <div className="bg-[var(--college-card-bg-color)] py-3">
        <div className="both-side-padding !container mx-auto flex flex-col md:flex-row gap-5 ">
          <img loading="lazy"
            data-aos="fade-right"
            src="https://images.pexels.com/photos/3772623/pexels-photo-3772623.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="author"
            className="w-[250px] rounded-md"
          />
          <div
            data-aos="fade-left"
            className="text-sm text-[var(--muted-color)]"
          >
            <h1 className="text-xl font-semibold text-[var(--active-color)]">
              Shivam Kumar
            </h1>
            <p>
              Shivam Kumar is a seasoned writer with a passion for technology
              and innovation. With over a decade of experience in the tech
              industry, John brings valuable insights into the ever-evolving
              world of technology, covering topics such as artificial
              intelligence, blockchain, cybersecurity, and emerging startups.
            </p>
            <p>
              Throughout his career, John has contributed to leading tech
              publications, offering in-depth analysis, expert opinions, and
              well-researched articles that bridge the gap between complex
              technologies and everyday users. His writing has been featured in
              TechCrunch, Wired, and The Verge, making him a trusted voice in
              the industry.
            </p>
            <p>
              John holds a degree in Computer Science and has worked closely
              with tech entrepreneurs, developers, and industry leaders to
              understand the latest trends shaping the digital world. Beyond his
              professional work, he enjoys speaking at conferences, hosting tech
              podcasts, and mentoring young writers and tech enthusiasts.
            </p>
          </div>
        </div>
      </div>
      <div className=" both-side-padding my-5  !container mx-auto">
        <div className="bg-[var(--college-card-bg-color)] pt-3 pb-2 px-2 rounded-md">
          <div className="flex text-xl font-semibold justify-between gap-3 flex-wrap md:flex-nowrap">
            <h2>News and Articles by Shivam Kumar</h2>
            <p>
              <span className="text-[var(--active-color)]">300</span> Total
              Articles
            </p>
          </div>
          <AuthorPageArticles author_id={12} />
        </div>
      </div>
    </>
  );
};

export default page;
