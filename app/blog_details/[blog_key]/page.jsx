const blogPosts = [
  {
    id: 1,
    title: "The Impact of Artificial Intelligence on Modern Education",
    content: `
      <p class="text-lg leading-relaxed text-gray-700">Artificial Intelligence (AI) is revolutionizing the education sector, offering personalized learning experiences and automating administrative tasks. This technological advancement is reshaping how students learn and how educators teach. With the rise of AI-powered tools, education is becoming more interactive, accessible, and efficient than ever before.</p>
      
      <h2 class="text-2xl font-bold  md:mt-6 my-1">Personalized Learning</h2>
      <p class="text-base leading-relaxed text-gray-700">AI-powered systems can adapt to each student's unique learning style and pace. By analyzing a student's performance data, these systems can offer tailored content and recommendations, ensuring that each learner receives the support they need to succeed. As a result, students who may have struggled in traditional settings can thrive through personalized attention.</p>
      
      <h2 class="text-2xl font-bold  md:mt-6 my-1">Automated Grading</h2>
      <p class="text-base leading-relaxed text-gray-700">AI can significantly reduce the time educators spend on grading assignments and tests. Natural Language Processing (NLP) algorithms can evaluate written responses, providing quick and consistent feedback to students. This technology ensures that students receive valuable feedback faster, allowing them to improve continuously.</p>
      
      <h2 class="text-2xl font-bold  md:mt-6 my-1">Enhanced Collaboration</h2>
      <p class="text-base leading-relaxed text-gray-700">AI tools are enabling new ways for students and educators to collaborate. Virtual classrooms powered by AI can host dynamic discussions, track participation, and provide instant language translations, ensuring inclusivity in diverse learning environments. Students from different regions can now work together seamlessly, regardless of their native language or time zone.</p>

      <h2 class="text-2xl font-bold  md:mt-6 my-1">Future Outlook</h2>
      <p class="text-base leading-relaxed text-gray-700">The integration of AI into education continues to grow, with emerging technologies such as virtual reality (VR) and augmented reality (AR) further enhancing the learning experience. As AI becomes more sophisticated, we can anticipate even more innovative applications in the education sector. AI-powered VR environments, for example, could allow students to explore historical events or scientific concepts firsthand in immersive 3D worlds.</p>

      <h2 class="text-2xl font-bold  md:mt-6 my-1">Challenges and Ethical Considerations</h2>
      <p class="text-base leading-relaxed text-gray-700">While the benefits of AI in education are transformative, challenges such as data privacy, algorithmic bias, and the potential over-reliance on technology must be addressed. Educators and policymakers need to collaborate to ensure ethical implementations of AI in the classroom. For instance, AI systems must be transparent, fair, and accountable, ensuring that all students are treated equitably.</p>
      
      <h3 class="text-xl font-semibold text-gray-800 mt-4 mb-2">Data Privacy Concerns</h3>
      <p class="text-base leading-relaxed text-gray-700">AI systems in education collect and process vast amounts of data about students, raising concerns about data privacy. To protect students, it is essential to implement strict privacy policies and safeguard personal information. Ensuring that students’ data is secure and used responsibly is a top priority for the future of AI in education.</p>
      
      <h3 class="text-xl font-semibold text-gray-800 mt-4 mb-2">Algorithmic Bias</h3>
      <p class="text-base leading-relaxed text-gray-700">Another critical issue is algorithmic bias. AI systems are only as good as the data they are trained on. If the data contains biases, the AI system may perpetuate those biases, potentially affecting the fairness of decisions made about students. Developers must carefully review and correct any biases in AI models to avoid unintended consequences.</p>
      
      <h2 class="text-2xl font-bold  md:mt-6 my-1">Conclusion</h2>
      <p class="text-base leading-relaxed text-gray-700">The fusion of technology and education is transforming how knowledge is shared and absorbed. While challenges remain, the potential benefits of AI in education are immense, paving the way for a future where learning is accessible, personalized, and effective. As AI continues to evolve, we can expect to see even greater advancements in how it impacts the education sector.</p>

      <h2 class="text-2xl font-bold  md:mt-6 my-1">AI in Education: Looking Ahead</h2>
      <p class="text-base leading-relaxed text-gray-700">The future of education with AI looks incredibly promising. From adaptive learning environments that cater to the needs of every student to more efficient administration and teaching practices, AI will continue to shape the way we learn. By working together, educators, policymakers, and technologists can ensure that AI in education serves the needs of all learners, fostering a more inclusive, effective, and innovative educational landscape.</p>
    `,
    date: "2023-05-15",
    author: {
      name: "Dr. Emily Chen",
      role: "Professor of Computer Science",
      avatar: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600",
      bio: "Dr. Chen specializes in AI and its applications in education. She has published numerous papers on adaptive learning systems and speaks at international conferences.",
    },
    tags: ["Artificial Intelligence", "Education", "Technology", "Learning"],
    image:'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
];

function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

function AuthorBio({ author }) {
  return (
    <div className="mt-8 border p-3 bg-gray-50 rounded-lg shadow-md">
      <div className="flex items-center">
        <img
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

  return (
    <>
     <img
          src={post.image}
          alt={post.title}
          width={800}
          height={400}
          className="w-full h-60 md:hidden object-cover "
        />
    <div className="both-side-padding !container mx-auto bg-white">
      <div className=" md:border md:p-3 md:rounded-lg">
        <img
          src={post.image}
          alt={post.title}
          width={800}
          height={400}
          className="w-full hidden md:block h-64 object-cover rounded-lg "
        />
        <h1 className="text-xl md:text-4xl font-extrabold my-2  md:my-4">{post.title}</h1>
        <div className="flex flex-col md:flex-row md:items-center gap-2 items-end justify-between text-sm text-gray-600 mb-6">
          <p>{formatDate(post.date)}</p>
          <div className="flex whitespace-nowrap flex-wrap gap-2 md:space-x-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-blue-100  text-[var(--active-color)] px-3 py-1 rounded-full text-xs font-semibold"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
        <div
          className="prose max-w-none mb-8"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <AuthorBio author={post.author} />
      </div>
    </div>
    </>
  );
};

export default page;
