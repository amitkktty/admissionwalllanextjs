import { Bookmark, CalendarDays, IndianRupee, MapPin } from "lucide-react";

const getRandomTagColor = () => {
  const tagColors = [
    "bg-slate-200 text-[var(--active-color)]",
    "bg-green-100 text-green-600",
    "bg-red-100 text-red-600",
    "bg-yellow-100 text-yellow-600",
    "bg-blue-100 text-blue-600",
    "bg-purple-100 text-purple-600",
    "bg-orange-100 text-orange-600",
    "bg-pink-100 text-pink-600",
    "bg-indigo-100 text-indigo-600",
    "bg-teal-100 text-teal-600",
    "bg-rose-100 text-rose-600",
    "bg-lime-100 text-lime-600",
    "bg-cyan-100 text-cyan-600",
    "bg-emerald-100 text-emerald-600",
  ];
  return tagColors[Math.floor(Math.random() * tagColors.length)];
};

const CareerJobCard = ({ object }) => {
  return (
    <div className=" grid md:grid-cols-5 gap-4 bg-white  items-center p-3 rounded-md transform hover:translate-y-[-.25rem] transition-all ease-in-out duration-200">
      <div className="flex md:col-span-2 items-center gap-3">
        <div className="md:size-20 size-24 border border-[var(--active-color)] rounded-md md:rounded-full p-1">
          <div className="size-full bg-[var(--bg-light-color)] rounded-md md:rounded-full">
            <img
              className=" size-full object-contain"
              src="/career/company-logo.png"
              alt="company img"
            />
          </div>
        </div>
        <div className="flex-1 pr-2">
          <h3 className="text-xl font-bold">{object.title}</h3>
          <p className="text-sm text-[var(--muted-color)]">
            {object.description}
          </p>
        </div>
      </div>
      <div className="md:col-span-2">
        <div className=" flex text-xs md:text-sm items-center gap-2">
          {object.tags?.map((tag, index) => (
            <button key={index} className={`py-1 px-2 rounded-md ${getRandomTagColor()}`}>
              {tag}
            </button>
          ))}
        </div>

        <div className="flex gap-2 mt-2 text-xs md:text-sm whitespace-nowrap">
          <button className=" flex gap-1 items-center bg-gray-100 py-1 px-2 rounded-md  text-black">
            <MapPin className=" hidden md:inline size-3" /> {object.location}
          </button>
          <button className=" flex gap-1 items-center bg-slate-200 py-1 px-2 rounded-md text-[var(--active-color)]">
            <CalendarDays className="hidden md:inline size-3" /> {object.datePosted}
          </button>
          <button className=" flex gap-1 items-center bg-green-100 py-1 px-2 rounded-md text-green-600">
            <IndianRupee className="hidden md:inline size-3" /> {object.salary}
          </button>
        </div>
      </div>
      <div className=" flex w-full mt-3 md:mt-0 md:flex-col gap-2">
        <button className=" w-fit md:flex-1 flex items-center justify-center md:gap-3 gap-1 transition-all ease-in-out duration-200 p-2 md:w-full px-6 rounded-full bg-green-200 text-[var(--dark-green-color)] hover:bg-[var(--dark-green-color)] hover:text-white">
          <Bookmark className="size-5" />
          <span className=" hidden md:inline">Save for Later</span>
        </button>
        <button className=" flex-1 hover:ring-4 transition-all ease-in-out duration-200 p-2 w-full px-4 rounded-full text-white bg-[var(--active-color)]">
          Apply Now
        </button>
      </div>
    </div>
  );
};

export default CareerJobCard;
