import { cn } from "@/lib/utils";
import Link from "next/link";

const AdBanner = ({
  imageUrl,
  linkUrl,
  alt = "Advertisement",
  className = "max-h-[200px] rounded-md overflow-hidden my-5 w-full",
  grayscale = true,
}) => {
  // If no image URL provided, don't render anything
  if (!imageUrl) {
    return null;
  }

  const imageClasses = `h-full w-full object-cover ${
    grayscale ? "grayscale-[.5]" : ""
  }`;

  // If link URL is provided, wrap in Link component
  if (linkUrl) {
    return (
      <Link
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <img
          max-height={200}
          loading="lazy"
          src={imageUrl}
          alt={alt}
          className={cn(imageClasses, "object-cover max-h-[200px] mb-5 rounded-md")}
        />
      </Link>
    );
  }

  // If no link URL, render as plain image
  return (
    <div className={className}>
      <img
        max-height={200}
        loading="lazy"
        src={imageUrl}
        alt={alt}
        className={cn(imageClasses, "object-cover  max-h-[200px] mb-5 rounded-md")}
      />
    </div>
  );
};

export default AdBanner;
