'use client'
import { cn } from "@/lib/utils";

const SmButton = ({
  className,
  isreturn = false,
  object,
  onClickC,
  id = null,
  isMerge = false,
  slug='',
}) => {
  return (
    <button
      className={cn(
        "py-1 h-8 text-nowrap border active:scale-95 px-3 rounded-full text-xs font-semibold hover:bg-[var(--active-color)] hover:text-white transition-all duration-300 ease-linear bg-white",
        className
      )}
      onClick={() => {
        if (typeof onClickC === "function") {
          if(slug) return onClickC(slug);
          if (isreturn) {
            return onClickC(object);
          }
          onClickC(isMerge ? `${id}-${object}` : id);
        }
      }}
    >
      {object}
    </button>
  );
};

export default SmButton;
