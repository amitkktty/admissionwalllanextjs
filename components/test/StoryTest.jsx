"use client";
import useAppStore from "@/Store/useAppStore";
import { ChevronsDown, ChevronsUp, X } from "lucide-react";
import { useState } from "react";
import Stories from "stories-react";
import "stories-react/dist/index.css";

const StoryTest = ({ object }) => {
  const { toggleStoryOpen, setStoryIndex, storyCurrenIndex } = useAppStore();
  function handleClick() {
    setStoryIndex(null);
    toggleStoryOpen();
  }
  function handleNext() {
    if (storyCurrenIndex +1< object.length) {
      setStoryIndex(storyCurrenIndex + 1);
    } else {
      setStoryIndex(null);
      toggleStoryOpen();
    }

  }
  
  const [up,setUp] = useState(false)

  return (
    <div
      className={`fixed top-0 left-0 w-screen h-screen z-50 flex flex-col justify-center items-center bg-black/90 transition-all duration-300 `}
    >
      <div className="relative md:h-[calc(100dvh-5rem)] h-full aspect-[9/16] transition-transform duration-300 scale-90">
        <Stories
          // pauseStoryWhenInActiveWindow
          onAllStoriesEnd={() => handleNext()}
          width="100%"
          height="100%"
          stories={object[storyCurrenIndex].stories}
        />

        {/* Close button */}
        <button
          onClick={() => handleClick()}
          className="absolute top-1 left-1 bg-red-500 z-[687656562] text-white rounded  shadow-lg transition-all hover:scale-110"
        >
          <X size={20} />
        </button>
      

      </div>
      <button onClick={()=>setUp(!up)} className="text-[var(--active-color)]  absolute w-fit bg-white flex z-10 justify-center bottom-2 left-[50%]   md:hidden ">{!up?<ChevronsUp className="size-10" />:<ChevronsDown className="size-10" />}</button>
      <div className={`flex transform  bg-[#ffffff2d] md:bg-transparent transition-transform ease-in-out duration-150 md:-mt-8 -mt-28 md:w-[calc(100dvw-2rem)] w-screen scrollbar-hide justify-center  overflow-x-auto gap-3 items-center md:translate-y-[0] ${up?'translate-y-[0]':'translate-y-[90px]'}`}>
        {object.map((u, index) => (
          <div onClick={() => setStoryIndex(index)} key={index}>
            <div className={` rounded-md overflow-hidden relative w-[80px] h-[100px] ${storyCurrenIndex === index && 'border-2 border-white'} `}>
              <img
                className=" absolute top-0  left-0 size-full"
                src={u.avatar}
                alt={u.name}
              />
              <div class={`bg-gradient-to-t ${storyCurrenIndex === index ? 'from-[#221fe0bb]':'from-[#ffffffbb]'} to-transparent blur-sm absolute size-full`}></div>
              <div className=" absolute w-full flex justify-center bottom-0 ">
                <h3 className={` font-semibold text-xs text-center ${storyCurrenIndex === index ? 'text-white from-[#221fe0bb]':'text-[var(--active-color)] from-[#ffffffbb]'}`}>{u.name}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoryTest;
