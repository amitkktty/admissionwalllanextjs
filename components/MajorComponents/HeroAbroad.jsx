import { FaPlay } from "react-icons/fa";
import { MdFavorite } from "react-icons/md";

const HeroAbroad = () => {
  return (
    <div className="bg-[var(--lighter-bg-color)] py-3">
      <div className=" both-side-padding !container flex justify-between gap-8 items-center mx-auto">
        <div>
          <h3 className=" uppercase text-lg text-[var(--active-color)]">study abroad</h3>
          <h1 className=" text-2xl font-bold">
          Explore the World, Expand <span className="text-[var(--active-color)]">Your Future</span>
          </h1>
          <p className=" text-sm mt-2 line-clamp-5 md:mt-3 text-[var(--muted-color)]">
            Embark on a life-changing journey with our study abroad programs!
            Experience top-tier education at world-renowned universities,
            immerse yourself in diverse cultures, and build lifelong
            connections. Studying abroad opens doors to global career
            opportunities, enhances personal growth, and gives you a competitive
            edge in today’s dynamic world. Whether you dream of exploring
            vibrant cities, mastering a new language, or gaining hands-on
            experience in your field, we’re here to guide you every step of the
            way. Start your international adventure today and shape a future
            without limits! 🚀✨
          </p>
          <div className="flex gap-5 mt-7 items-center">
            <button className=" flex items-center cursor-pointer hover:shadow-md hover:shadow-[var(--active-color)] gap-2 bg-[var(--active-color)] text-white text-sm py-2 px-4 rounded-sm">
              Watch Intro Video <FaPlay />
            </button>
            <button className=" flex items-center bg-white gap-2 border cursor-pointer hover:shadow-[var(--active-color)] hover:border-transparent  hover:bg-[var(--active-color)] hover:text-white shadow-md text-[var(--active-color)] text-sm py-2 px-4 rounded-sm">
              I am Interest in <MdFavorite />
            </button>
          </div>
        </div>
        <img loading="lazy" src="/study-abroad/study-abroad-r.png" alt="hero abroad" className=" hidden md:block md:h-[359px] object-contain" />
      </div>
    </div>
  );
};

export default HeroAbroad;
