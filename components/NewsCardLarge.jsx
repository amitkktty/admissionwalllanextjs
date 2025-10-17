// "use client";
import { formatDateTime, formatString, removeDoubleQuotes } from "@/app/helperFuncions";
import Link from "next/link";
import ReactPlayer from "react-player";

const NewsCardLarge = ({ object }) => {

  const authorInfo = object.authorInfo;
  const imgUrl = process.env.NEXT_PUBLIC_IMAGE_URL;

  return (
    <div className="flex flex-col pb-5 md:flex-row gap-2 md:gap-5 md:p-2 md:pr-4 rounded-md overflow-hidden items-center bg-white">
      <div className="w-full md:max-w-[40%] h-[250px] rounded-lg overflow-hidden ">
        {/* <ReactPlayer
          width="100%"
          height="100%"
          url={`https://youtu.be/UTky8eipUhA?si=JIkmwyLhQzUcbbIc`}
          config={{
            youtube: {
              playerVars: { showinfo: 1 },
              rel: 0,
            },
          }}
          light={
            <img
              src="https://images.unsplash.com/photo-1525921429624-479b6a26d84d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sbGVnZXxlbnwwfHwwfHx8MA%3D%3D"
              className="size-full object-cover"
              alt="Thumbnail"
            />
          }
          controls
        /> */}
        <img
          loading="lazy"
          src={imgUrl + "/" + object.image}
          alt={object.title}
          className="size-full object-cover"
        />
      </div>
      <div className="px-2 md:px-0">
        <Link
          href={`/news?category=${object.category}`}
          className=" hover:underline uppercase text-[var(--active-color)] text-lg"
        >
          {object.category}
        </Link>
        <h1 className=" text-xl font-semibold">{object.title}</h1>
        <p className=" text-sm">
          By-{" "}
          <span className="text-[var(--active-color)] font-semibold">
            {authorInfo?.name || "unknown"}
          </span>{" "}
          | {formatDateTime(object.pubDate,true,true)}
        </p>
        <p className=" text-[var(--muted-color)] mt-3 mb-6">
          <div dangerouslySetInnerHTML={{ __html: removeDoubleQuotes(object.shortDesc) }} />
        </p>
        <div className=" flex justify-center md:justify-normal">
          <Link
            href={`/news/${object.slug}`}
            className=" text-[var(--active-color)] border border-[var(--active-color)] px-5 py-2 rounded-sm hover:text-white hover:bg-[var(--active-color)] transition-all duration-200 ease-in-out"
          >
            Continue Reading
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCardLarge;
