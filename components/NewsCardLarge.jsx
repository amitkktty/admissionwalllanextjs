// "use client";
import Link from "next/link";
import ReactPlayer from "react-player";

const NewsCardLarge = ({ object }) => {
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return (
    <div className="flex flex-col pb-5 md:flex-row gap-2 md:gap-5 md:p-2 md:pr-4 rounded-md overflow-hidden items-center bg-[var(--college-card-bg-color)]">
      <div className="w-full md:max-w-[40%] h-[250px] rounded-lg overflow-hidden ">
        {/* <ReactPlayer
          width="100%"
          height="100%"
          url={object.imgUrl}
          config={{
            youtube: {
              playerVars: { showinfo: 1 },
            },
          }}
          controls
        /> */}
        <img loading="lazy" src={object.imgUrl} alt={object.title} className="size-full object-cover" />
      </div>
      <div className="px-2 md:px-0">
        <Link href={`/news_updates?category=${object.category}`} className=" hover:underline uppercase text-[var(--active-color)] text-lg">{object.category}</Link>
        <h1 className=" text-xl font-semibold">{object.title}</h1>
        <p className=" text-sm">
          By- <span className="text-[var(--active-color)] font-semibold">{object.postedBy}</span>{' '}|{' '}
          {formatDate(object.date)}{' '},{' '}
          {object.time}
        </p>
        <p className=" text-[var(--muted-color)] mt-3 mb-6">{object.desc}</p>
        <div className=" flex justify-center md:justify-normal">
        <Link href={`/news_updates_details/${object.id+'-'+object.title}`} 
        className=" text-[var(--active-color)] border border-[var(--active-color)] px-5 py-2 rounded-sm hover:text-white hover:bg-[var(--active-color)] transition-all duration-200 ease-in-out"
        >Continue Reading
        </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCardLarge;
