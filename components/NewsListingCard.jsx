import { formatDateTime, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";

export default function NewsListingCard({ object }) {
  const imgUrl = process.env.NEXT_PUBLIC_IMAGE_URL;

  return (
    <div className="relative overflow-hidden border bg-white rounded-lg p-2  flex flex-col md:flex-row gap-3 shadow hover:shadow-lg transition-shadow duration-200">
      {/* News Image */}
      <Link
        href={`/news/${object.slug}`}
        className="flex-shrink-0 w-full md:w-40   rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center"
      >
        {object?.image ? (
          <img
            src={imgUrl + "/" + object.image}
            alt={object.title}
            className="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-105"
          />
        ) : (
          <div className="w-full min-h-24 h-full flex items-center justify-center text-gray-300 text-4xl font-bold bg-gray-200">
            N
          </div>
        )}
      </Link>
      {/* News Content */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {object?.category && (
              <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-medium">
                {object.category}
              </span>
            )}
            {object?.pubDate && (
              <span className="text-xs text-gray-400 ml-auto">
                {formatDateTime(object.pubDate)}
              </span>
            )}
          </div>
          <Link href={`/news/${object.slug}`}  className=" hover:underline">
            <h3 className="text-lg font-bold mb-1 line-clamp-2 text-[var(--active-color)]">
              {object.title}
            </h3>
          </Link>
          <p className="text-gray-600 text-sm mb-2 line-clamp-3">
            <div
              dangerouslySetInnerHTML={{
                __html: removeDoubleQuotes(object.shortDesc),
              }}
            />
          </p>
        </div>
        <div className="mt-2 flex gap-2">
          <Link
            href={`/news/${object.slug}`}
            className="py-2 px-4 text-xs border border-[var(--active-color)] text-white bg-[var(--active-color)] hover:shadow-lg hover:shadow-[var(--active-color)] font-semibold rounded-lg transition-all duration-200 ease-in-out capitalize"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
}
