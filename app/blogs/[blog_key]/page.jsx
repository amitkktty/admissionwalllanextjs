import dynamic from "next/dynamic";

// Dynamically import components without loading state
const CommentForm = dynamic(() =>
  import("@/components/MajorComponents/CommentForm")
);
const SmButton = dynamic(() => import("@/components/SmButton"));

// If you're using a helper function that doesn't need to be dynamically imported, keep it as a regular import.
import { formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import BlogListingCard from "@/components/BlogListingCard";
import { IoIosTimer } from "react-icons/io";
import Category from "./Category";

function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}
const formatDateTime = (inputDate) => {
  if (!inputDate) {
    console.error("Input date is empty or undefined");
    return null;
  }

  // Normalize input (replace space with 'T' if needed)
  const normalizedDate = inputDate.includes(" ")
    ? inputDate.replace(" ", "T")
    : inputDate;

  // Try to create a Date object
  const date = new Date(normalizedDate);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    console.error("Invalid date format:", inputDate);
    return null;
  }

  // Extract values
  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "short" }); // e.g., Mar
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert 24-hour to 12-hour format

  return `${day} ${month} ${year} | ${hours}:${minutes} ${ampm}`;
};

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

const page = async ({ params }) => {
  const slug = params.blog_key;
  const id_slug = slug.split("-")[0];

  if (!slug) {
    notFound();
  }

  const frontend_url = process.env.NEXT_PUBLIC_FRONTEND_URL;
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  async function fetchBlogData(key) {
    try {
      const full_url = `${frontend_url}/api/blog/details/${slug}`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data?.data || data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  async function fetchLatestBlogsData() {
    try {
      const full_url = `${frontend_url}/api/blog/latest`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data?.data || data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  async function fetchTopBlogsData() {
    try {
      const full_url = `${frontend_url}/api/blog/top`;

      const response = await fetch(full_url, { method: "GET" });

      if (!response.ok) {
        console.error(
          `Failed to fetch college data. Status: ${response.status}`
        );
        throw new Error("Failed to fetch college data");
      }

      const data = await response.json();
      return data?.data || data;
    } catch (error) {
      console.error("Error fetching data:", error.message);
      return null;
    }
  }
  const post = await fetchBlogData(slug);
  const latestBlogs = await fetchLatestBlogsData();
  const topBlogs = await fetchTopBlogsData();
  // console.log("Post data:", post);

  // if(true) return <div>Loading...</div>;

  return (
    <>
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
                src={image_url + "/" + post.blog_image}
                alt={post.title}
                width={800}
                height={400}
                className="w-full h-60 md:h-64 object-cover rounded-lg "
              />
              <div className="bg-white py-3 px-2 rounded-md">
                <h1 className="text-xl  font-extrabold  ">{post.title}</h1>
                <div className="flex flex-col md:flex-row md:items-start gap-2 items-end justify-between text-sm text-gray-600 mb-6">
                  <p className=" whitespace-nowrap">
                    {formatDate(post.publish_date)}
                  </p>
                  <div className="flex whitespace-nowrap flex-wrap gap-2 md:space-x-2">
                    {post.tags.split(",").map((tag) => (
                      <p
                        // href={`/blogs?category=${tag}`}
                        key={tag}
                        className="bg-blue-100 hover:text-white hover:bg-[var(--active-color)]  text-[var(--active-color)] px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        #{tag}
                      </p>
                    ))}
                  </div>
                </div>
                <div
                  className="prose prose-headings:my-0 prose-headings:p-0 prose-h1:text-xl prose-h2:text-lg prose-headings:text-sm prose-p:py-1 prose-p:m-0 prose-p:text-[15px] prose-th:bg-[var(--active-color)] prose-th:text-white max-w-none"
                  dangerouslySetInnerHTML={{ __html: post.description }}
                />
              </div>
              {/* <AuthorBio author={post.author} /> */}
            </div>
          </div>
          <div className="md:w-[30%] pb-5 md:h-full md:max-h-[calc(100vh-100px)] md:overflow-hidden md:overflow-y-auto md:sticky md:top-[100px] md:z-10">
            <div className="bg-[var(--college-card-bg-color)] py-2 rounded-lg">
              <h2 className="font-bold text-xl px-2">Top Blogs</h2>
              <div className=" divide-y">
                {topBlogs.map((item, index) => (
                  <Link key={index} href={`/blogs/${item.slug}`}>
                    <div className=" hover:bg-white transition-all duration-200 ease-in-out cursor-pointer pt-2">
                      <div className="flex gap-2 px-2">
                        {item.blog_image && (
                          <img
                            loading="lazy"
                            src={image_url + "/" + item.blog_image}
                            alt={removeDoubleQuotes(item.title)}
                            className="size-12 rounded-lg object-cover bg-[var(--active-color)] "
                          />
                        )}
                        <div>
                          <h4 className=" leading-4 line-clamp-2  text-xs mb-1">
                            {removeDoubleQuotes(item.title)}
                          </h4>

                          <p className="flex items-center whitespace-nowrap gap-1 text-xs text-[var(--muted-color)]">
                            <IoIosTimer />{" "}
                            <span>{formatDateTime(item.publish_date)}</span>
                          </p>
                        </div>
                      </div>
                      {topBlogs.length - 1 > index && <hr className="mt-2" />}
                    </div>
                  </Link>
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
              <Category />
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
          {latestBlogs.slice(0, 4).map((blog, index) => (
            <BlogListingCard key={index} object={blog} />
          ))}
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
