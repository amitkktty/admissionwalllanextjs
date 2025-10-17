"use client";

import useAppStore from "@/Store/useAppStore";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const DetailsTabs = ({ object, active ,isZero=false,id}) => {
  const { tabActiveTab, setTabActiveTab } = useAppStore();
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    if (!active) {
      setTabActiveTab(object[0]);
    } else {
      setTabActiveTab(active);
    }
  }, []);

  useEffect(() => {
    const checkScrollability = () => {
      if (!scrollContainerRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
    };

    checkScrollability();

    if (scrollContainerRef.current) {
      const observer = new ResizeObserver(checkScrollability);
      observer.observe(scrollContainerRef.current);

      scrollContainerRef.current.addEventListener("scroll", checkScrollability);
      window.addEventListener("resize", checkScrollability);

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", checkScrollability);
        scrollContainerRef.current?.removeEventListener("scroll", checkScrollability);
      };
    }
  }, [object]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -150, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 150, behavior: "smooth" });
    }
  };

  return (
    <div  data-aos='fade-up' className={`${!isZero && 'bg-[var(--college-card-bg-color)]'} sticky top-[58px] md:top-[93px] z-[11] pt-2`}>
      <div className={`${!isZero && 'both-side-padding !container mx-auto'}  flex items-center gap-2`}>
        {/* Left Scroll Button */}
        {canScrollLeft && (
          <button
            onClick={scrollLeft}
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 active:scale-90"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Scrollable Tabs */}
        <div className="flex-1 overflow-hidden">
          <ul
            ref={scrollContainerRef}
            className="flex overflow-x-auto hide-scroll gap-3 scroll-smooth"
          >
            {object.map((tab, index) => (
              <li key={index}>
                <Link
                href={id?'#'+id :'#'}
                onClick={() => setTabActiveTab(tab)}
                
                className={`cursor-pointer px-1 whitespace-nowrap relative before:absolute before:bottom-0 before:left-0 before:h-[2px] before:bg-[var(--active-color)] before:w-0 before:transition-all before:duration-300 before:ease-in-out text-sm ${
                  tabActiveTab === tab
                    ? "text-[var(--active-color)] font-semibold border-b-[3px] border-[var(--active-color)]"
                    : "hover:before:w-full"
                }`}
              >
                {tab}
              </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Scroll Button */}
        {canScrollRight && (
          <button
            onClick={scrollRight}
            className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 active:scale-90"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
      <hr />
    </div>
  );
};

export default DetailsTabs;
