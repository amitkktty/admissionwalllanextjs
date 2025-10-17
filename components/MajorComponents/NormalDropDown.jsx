import Link from "next/link";
import { IoIosCloseCircleOutline } from "react-icons/io";

const NormalDropDown = ({ object, menuOpen, refEle }) => {
  return (
    <div className="fixed top-[85px] text-white text-sm     w-full  ">
      <div className="  both-side-padding !container mx-auto flex justify-end">
        <div
          ref={refEle}
          className=" w-fit bg-[var(--active-color)] p-2 rounded-lg mr-28"
        >
          <div className="flex  justify-end">
            <button
              className=" text-[white]   top-0 right-0  md:hidden text-5xl  "
              onClick={() => menuOpen(false)}
            >
              <IoIosCloseCircleOutline />
            </button>
          </div>
          <span className="mt-10">
            {object.map((item, index) => (
              <Link href={item.url} key={index} onClick={() => menuOpen(false)}>
                <p
                  className={`py-1 px-3 mb-1 whitespace-nowrap rounded-md   hover:bg-[white] bg-[#ffffff1c] hover:text-[var(--active-color)] cursor-pointer  transition-all duration-200 ease-in `}
                >
                  {item.label}
                </p>
              </Link>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
};

export default NormalDropDown;
