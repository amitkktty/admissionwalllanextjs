'use client'
import { cn } from "@/lib/utils";

const SmButton = ({ className, object, onClickC,id=null,isMerge = false }) => {
  return (
    <button
      className={cn(
        "py-1 h-8 text-nowrap border px-5 rounded-full text-sm font-semibold hover:bg-[var(--active-color)] text-[var(--active-color)] hover:text-white transition-all duration-300 ease-linear bg-[var(--lighter-bg-color)]",
        className
      )}
      onClick={onClickC?()=>onClickC(isMerge?id+'-'+object:id): (() => {})} // Fallback to a no-op function
    >
      {object}
    </button>
  );
};

export default SmButton;
