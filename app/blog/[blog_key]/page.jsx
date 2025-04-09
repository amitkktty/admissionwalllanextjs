import { formatString } from "@/app/helperFuncions";
import BlogListingCard from "@/components/BlogListingCard";
import CommentForm from "@/components/MajorComponents/CommentForm";
import BlogSEO from "@/components/seo/BlogSEO";
import SmButton from "@/components/SmButton";
import Link from "next/link";

// export async function metadata({ params }) {
//   // Fetch blog data based on the dynamic ID
//   // const blog = await fetchBlogData(params.id);

//   // Return metadata dynamically based on the fetched blog data

//   const blog = {}

//   return {
//     title: `${blog.title} | Admission Wala`,
//     description: blog.excerpt || 'Explore expert education blogs and career guidance.',
//     robots: 'index, follow',
//     openGraph: {
//       title: `${blog.title} | Admission Wala`,
//       description: blog.excerpt || 'Explore expert education blogs and career guidance.',
//       url: `https://www.admissionwala.com/blogs/${blog.id}`,
//       siteName: 'Admission Wala',
//       images: [
//         {
//           url: blog.image || 'https://www.admissionwala.com/images/default-blog-banner.jpg',
//           width: 1200,
//           height: 630,
//           alt: blog.title || 'Education Blog Banner',
//         },
//       ],
//       type: 'website',
//     },
//     twitter: {
//       card: 'summary_large_image',
//       title: `${blog.title} | Admission Wala`,
//       description: blog.excerpt || 'Explore expert education blogs and career guidance.',
//       images: [blog.image || 'https://www.admissionwala.com/images/default-blog-banner.jpg'],
//     },
//     alternates: {
//       canonical: `https://www.admissionwala.com/blogs/${blog.id}`,
//     },
//   };
// }


const blogPosts = [
  {
    id: 1,
    title: "The Impact of Artificial Intelligence on Modern Education",
    content: `
<h1>The Impact of Artificial Intelligence on Modern Education</h1>
<p style="color: #555;">Artificial Intelligence (AI) is revolutionizing education, offering personalized learning experiences and automating administrative tasks. AI-powered tools make education more interactive, accessible, and efficient.</p>

<h2>Personalized Learning</h2>
<p>AI-powered systems adapt to each student's unique learning style, analyzing performance data to offer tailored content and recommendations. This ensures that students receive the support they need to succeed.</p>

<h2>Automated Grading</h2>
<p>AI reduces the time educators spend grading assignments. Natural Language Processing (NLP) algorithms evaluate responses, providing quick and consistent feedback.</p>

<h2>Enhanced Collaboration</h2>
<p>AI tools enable students and educators to collaborate globally. Virtual classrooms, AI-powered discussions, and language translation ensure inclusivity.</p>

<h2>AI Tools in Education</h2>
<table style="width: 100%; border-collapse: collapse; margin: 0;">
    <tr style="background-color: #f4f4f4;">
        <th style="border: 1px solid #ccc; padding: 10px;">AI Tool</th>
        <th style="border: 1px solid #ccc; padding: 10px;">Function</th>
    </tr>
    <tr>
        <td style="border: 1px solid #ccc; padding: 10px;">ChatGPT</td>
        <td style="border: 1px solid #ccc; padding: 10px;">Assists students with writing and research.</td>
    </tr>
    <tr>
        <td style="border: 1px solid #ccc; padding: 10px;">Grammarly</td>
        <td style="border: 1px solid #ccc; padding: 10px;">Enhances grammar and writing skills.</td>
    </tr>
    <tr>
        <td style="border: 1px solid #ccc; padding: 10px;">Khan Academy AI</td>
        <td style="border: 1px solid #ccc; padding: 10px;">Provides personalized tutoring.</td>
    </tr>
</table>

<h2>Challenges and Ethical Considerations</h2>
<h3>Data Privacy Concerns</h3>
<p>AI collects vast amounts of student data, raising concerns about security. Implementing strict privacy policies is crucial.</p>

<h3>Algorithmic Bias</h3>
<p>Bias in AI systems can lead to unfair outcomes. Developers must work to eliminate biases from training data.</p>

<h2>Future Outlook</h2>
<p>Emerging AI-driven technologies like VR and AR will enhance learning experiences. AI will continue to shape the future of education.</p>

<h2>Conclusion</h2>
<p>AI is transforming education, making learning personalized and efficient. Ethical considerations must be addressed to ensure fair and secure AI adoption.</p>

      `,
    date: "2023-05-15",
    author: {
      name: "Dr. Emily Chen",
      role: "Professor of Computer Science",
      avatar:
        "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600",
      bio: "Dr. Chen specializes in AI and its applications in education. She has published numerous papers on adaptive learning systems and speaks at international conferences.",
    },
    tags: ["Artificial Intelligence", "Education", "Technology", "Learning"],
    image:
      "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

function AuthorBio({ author }) {
  return (
    <div className="mt-8 border p-3 bg-white rounded-lg shadow-md">
      <div className="flex items-center">
        <img
          loading="lazy"
          src={author.avatar || "/placeholder.svg"}
          alt={author.name}
          width={64}
          height={64}
          className="rounded-full aspect-square object-cover"
        />
        <div className="ml-4">
          <h3 className="text-lg font-semibold">{author.name}</h3>
          <p className="text-gray-600">{author.role}</p>
        </div>
      </div>
      <p className="mt-4 text-gray-700">{author.bio}</p>
    </div>
  );
}

const page = ({ params }) => {
  const post = blogPosts[0];

  // if (!post) {
  //   notFound()
  // }

  const topCollegeBlogs = [
    {
      id: 1,
      title: "How AI is Revolutionizing Higher Education",
      image:
        "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2024-02-20",
      category: "Technology",
    },
    {
      id: 2,
      title: "Top 10 Scholarships Every College Student Should Apply For",
      image:
        "https://images.pexels.com/photos/5711921/pexels-photo-5711921.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2024-01-15",
      category: "Financial Aid",
    },
    {
      id: 3,
      title: "The Future of Online Learning: Pros and Cons",
      image:
        "https://images.pexels.com/photos/4145355/pexels-photo-4145355.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2024-03-05",
      category: "Education",
    },
    {
      id: 4,
      title: "Balancing Academics and Mental Health in College",
      image:
        "https://images.pexels.com/photos/5212335/pexels-photo-5212335.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2024-02-10",
      category: "Wellness",
    },
    {
      id: 5,
      title: "Best Study Techniques for College Success",
      image:
        "https://images.pexels.com/photos/3059745/pexels-photo-3059745.jpeg?auto=compress&cs=tinysrgb&w=600",
      date: "2024-01-30",
      category: "Study Tips",
    },
  ];

  const blogCategories = [
    "Technology",
    "Financial Aid",
    "Education",
    "Wellness",
    "Study Tips",
    "Mental Health",
    "Online Learning",
    "Scholarships",
    "Career Advice",
    "College Life",
  ];

  const latestBlogs = [
    {
      id: 1,
      img: "https://via.placeholder.com/150",
      tag: "Technology",
      title: "The Future of Web Development",
      desc: "In this post, we explore the ever-evolving landscape of web development. Modern technologies like React, Next.js, and GraphQL are reshaping the way we build web applications. We also dive into the rise of AI-driven tools that enhance web development workflows, the importance of serverless architecture, and the shift towards a mobile-first approach. The future promises a more connected, efficient, and automated development environment.",
      date: "2025-01-15",
      time: "12:30 PM",
    },
    {
      id: 2,
      img: "https://via.placeholder.com/150",
      tag: "Education",
      title: "AI in the Classroom: Revolutionizing Learning",
      desc: "AI is transforming education by providing personalized learning experiences. In this article, we examine how AI-powered tools assist both students and educators. From automated grading systems to personalized tutoring, AI is making learning more efficient and accessible. We also discuss the ethical considerations and challenges of using AI in educational settings.",
      date: "2025-01-18",
      time: "3:00 PM",
    },
    {
      id: 3,
      img: "https://via.placeholder.com/150",
      tag: "Health & Wellness",
      title: "Mental Health and Technology: A New Era",
      desc: "Technology is playing an increasingly important role in mental health care. In this post, we explore how teletherapy, mental health apps, and AI-powered tools are helping individuals manage their mental well-being. We also look at the challenges of maintaining a balance between technology and mental health, and the future of mental health care in the digital age.",
      date: "2025-01-20",
      time: "9:15 AM",
    },
    {
      id: 4,
      img: "https://via.placeholder.com/150",
      tag: "Business",
      title: "The Rise of Remote Work Culture",
      desc: "Remote work has become the new normal for many industries. In this article, we analyze the benefits and challenges of remote work, the tools that facilitate collaboration, and the impact on work-life balance. We also discuss how companies are adapting to a remote-first approach and what the future of work might look like in a post-pandemic world.",
      date: "2025-01-22",
      time: "5:45 PM",
    },
    {
      id: 5,
      img: "https://via.placeholder.com/150",
      tag: "Finance",
      title: "Cryptocurrency in 2025: Trends and Predictions",
      desc: "The world of cryptocurrency is constantly evolving. This article dives into the latest trends in blockchain technology, the rise of central bank digital currencies (CBDCs), and the regulatory landscape of crypto in 2025. We also explore how decentralized finance (DeFi) is changing traditional financial systems and what investors should watch out for in the coming years.",
      date: "2025-01-25",
      time: "11:00 AM",
    },
  ];

  return (
    <>
    <BlogSEO/>
    <div className="both-side-padding overflow-visible !container mx-auto ">
      <div className="flex flex-col md:flex-row gap-5 mt-3">
        <div className="flex-1">
          {/* <img loading="lazy"
          src={post.image}
          alt={post.title}
          width={800}
          height={400}
          className="w-full h-60 md:hidden object-cover "
        /> */}
          <div className="mb-5">
            <img
              loading="lazy"
              src={post.image}
              alt={post.title}
              width={800}
              height={400}
              className="w-full h-60 md:h-64 object-cover rounded-lg "
            />
            <div className="bg-white py-3 px-2 rounded-md">
              <h1 className="text-xl  font-extrabold  ">{post.title}</h1>
              <div className="flex flex-col md:flex-row md:items-center gap-2 items-end justify-between text-sm text-gray-600 mb-6">
                <p>{formatDate(post.date)}</p>
                <div className="flex whitespace-nowrap flex-wrap gap-2 md:space-x-2">
                  {post.tags.map((tag) => (
                    <Link
                      href={`/blogs?category=${tag}`}
                      key={tag}
                      className="bg-blue-100 hover:text-white hover:bg-[var(--active-color)]  text-[var(--active-color)] px-3 py-1 rounded-full text-xs font-semibold"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
              <div
                className="prose prose-headings:my-0 prose-headings:p-0 prose-h1:text-xl prose-h2:text-lg prose-headings:text-sm prose-p:py-1 prose-p:m-0 prose-p:text-[15px] prose-th:bg-[var(--active-color)] prose-th:text-white max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
            <AuthorBio author={post.author} />
          </div>
        </div>
        <div className="md:w-[30%] pb-5 md:h-full md:max-h-[calc(100vh-100px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[100px] md:z-10">
          <div className="bg-[var(--college-card-bg-color)] py-2 rounded-lg">
            <h2 className="font-bold text-xl px-2">Top Blogs</h2>
            <div className=" divide-y">
              {topCollegeBlogs.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-3 py-2 hover:bg-white px-2 items-center"
                >
                  <img
                    loading="lazy"
                    className="size-14 rounded-md  object-cover"
                    src={item.image}
                    alt={item.title}
                  />
                  <div>
                    <Link
                      href={`/blog/${item.id + "-" + formatString(item.title)}`}
                      className="text-sm font-semibold hover:underline"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs flex justify-between">
                      <span className="font-semibold">
                        Category:{" "}
                        <Link
                          href={`/blogs?category=${item.category}`}
                          className="text-[var(--active-color)] hover:underline "
                        >
                          {item.category}
                        </Link>
                      </span>
                      <span className="text-[var(--active-color)]">
                        {item.date}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-1">
              <Link
                href={"/blogs"}
                className="text-sm font-semibold hover:underline text-[var(--active-color)]"
              >
                View All Blogs
              </Link>
            </div>
          </div>
          <div className="bg-[var(--college-card-bg-color)] mt-4 py-2 rounded-lg">
            <h2 className="font-bold text-xl px-2">Categories</h2>
            <div className=" flex flex-wrap gap-1 mt-3 px-2">
              {blogCategories.map((item, index) => (
                <Link key={index} href={`/blogs?category=${item}`}>
                  <SmButton object={item} />
                </Link>
              ))}
            </div>
            <div className="flex justify-center mt-1">
              <Link
                href={"/blogs"}
                className="text-sm font-semibold hover:underline text-[var(--active-color)]"
              >
                View All
              </Link>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-semibold my-3">Latest Blogs</h2>
      <div className="grid gap-3 md:grid-cols-4">
        {/* {latestBlogs.slice(0, 4).map((blog, index) => (
          <BlogListingCard key={index} object={blog} />
        ))} */}
      </div>
      <div className="flex justify-center my-3">
        <Link
          href={"/blogs"}
          className="text-sm font-semibold hover:underline text-[var(--active-color)]"
        >
          View All Blogs
        </Link>
      </div>
      <div className=" mb-5">
        <CommentForm />
      </div>
    </div>
    </>
  );
};

export default page;
