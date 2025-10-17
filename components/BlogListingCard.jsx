import { formatDateTime } from "@/app/helperFuncions";
import Link from "next/link";
import { BiSolidLike } from "react-icons/bi";
import { Badge } from "./ui/badge";

const BlogListingCard = ({ object }) => {
  const image_url = process.env.NEXT_PUBLIC_IMAGE_URL;

  // Handle both old and new data structures
  const blogImage = object.blog_image || object.image;
  const publishDate = object.publish_date || object.pubDate;
  const category = object.name || object.category;
  const likes = object.likes || 0;
  const views = object.views || 0;
  const shortDesc = object.description || object.shortDesc;

  return (
    <div className="relative overflow-hidden border bg-white rounded-lg p-2 flex flex-col md:flex-row gap-3 shadow hover:shadow-lg transition-shadow duration-200">
      {/* Blog Image */}
      <Link
        href={`/blogs/${object.slug}`}
        className="flex-shrink-0 w-full md:w-40 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center relative"
      >
        {blogImage ? (
          <img
            loading="lazy"
            src={image_url + "/" + blogImage}
            alt={object.title}
            className="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-105"
          />
        ) : (
          <div className="w-full min-h-24 h-full flex items-center justify-center text-gray-300 text-4xl font-bold bg-gray-200">
            B
          </div>
        )}
        {/* {category && (
          <Badge className="absolute bottom-1 left-1 border bg-[var(--active-color)] hover:bg-[var(--active-color)] rounded-full text-[10px] px-2">
            {category}
          </Badge>
        )} */}
      </Link>

      {/* Blog Content */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {category && (
              <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-medium">
                {category}
              </span>
            )}
            <span className="text-xs text-gray-400 ml-auto">
              {formatDateTime(publishDate)}
            </span>
          </div>

          <Link href={`/blogs/${object.slug}`} className=" hover:underline">
            <h3 className="text-lg font-bold mb-1 line-clamp-2 text-[var(--active-color)]">
              {object.title}
            </h3>
          </Link>

          <p className="text-gray-600 text-sm mb-2 line-clamp-3">
            <span dangerouslySetInnerHTML={{ __html: shortDesc }} />
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <Link
            href={`/blogs/${object.slug}`}
            className="py-2 px-4 text-xs border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
          >
            Read More
          </Link>

          <div className="flex gap-4 text-[var(--active-color)] items-center">
            <div className="flex gap-1 items-center">
              <BiSolidLike className="text-lg" />
              <span className="font-semibold text-sm">{likes}</span>
            </div>
            {views > 0 && (
              <div className="flex gap-1 items-center text-gray-500">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span className="text-sm">{views}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogListingCard;
