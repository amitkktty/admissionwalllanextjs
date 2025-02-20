"use client";
import React, { useCallback, useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTelegramPlane,
  FaWhatsapp,
} from "react-icons/fa";
import { SiGooglenews } from "react-icons/si";
import { FaXTwitter } from "react-icons/fa6";
import { IoPrint } from "react-icons/io5";
import { useReactToPrint } from "react-to-print";

const SocialShare = ({
  text = "",
  isGoogle = false,
  isBig = false,
  isPrint = true,
}) => {
  // Capture the current URL dynamically
  const reactToPrintFn = useReactToPrint({
    content: useCallback(() => document.body, []),
    documentTitle: "Print Page",
    removeAfterPrint: true,
  });

  const shareOnSocialMedia = (platform) => {
    const currentUrl = window.location.href;
    const encodedText = encodeURIComponent(text);
    const encodedUrl = encodeURIComponent(currentUrl); // Use current URL dynamically
    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&summary=${encodedText}`;
        break;
      case "whatsapp":
        shareUrl = `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`;
        break;
      case "google-news":
        shareUrl = `https://news.google.com/share?url=${encodedUrl}&text=${encodedText}`;
        break;
      case "telegram":
        shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, "_blank");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className=" w-full md:w-fit flex justify-between md:justify-normal gap-2">
      {isGoogle && (
        <button
          onClick={() => shareOnSocialMedia("google-news")}
          title="Share on Google News"
          className={`${
            isBig ? "md:size-10 md:text-lg" : "md:size-6 md:text-sm "
          } size-10  bg-[#4685eb] text-white  social-icon md:bg-transparent  md:before:bg-[#4685eb] border-[#4685eb] md:text-[#4685eb] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold`}
        >
          <SiGooglenews />
        </button>
      )}
      <button
        onClick={() => shareOnSocialMedia("whatsapp")}
        title="Share on Whatsapp"
        className={`${
          isBig ? "md:size-10 md:text-lg" : "md:size-6 md:text-sm "
        } size-10  bg-[#25d366] text-white  social-icon md:bg-transparent md:before:bg-[#25d366] border-[#25d366] md:text-[#25d366] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold`}
      >
        <FaWhatsapp />
      </button>
      <button
        onClick={() => shareOnSocialMedia("facebook")}
        title="Share on FaceBook"
        className={`${
          isBig ? "md:size-10 md:text-lg" : "md:size-6 md:text-sm "
        } size-10  bg-[#0866ff] text-white  social-icon md:bg-transparent md:before:bg-[#0866ff] border-[#0866ff] md:text-[#0866ff] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold`}
      >
        <FaFacebookF />
      </button>
      <button
        onClick={() => shareOnSocialMedia("telegram")}
        title="Share on Telegram"
        className={`${
          isBig ? "md:size-10 md:text-lg" : "md:size-6 md:text-sm "
        } size-10  bg-[#2ea5dd] text-white  social-icon md:bg-transparent md:before:bg-[#2ea5dd] border-[#2ea5dd] md:text-[#2ea5dd] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold`}
      >
        <FaTelegramPlane />
      </button>
      <button
        onClick={() => shareOnSocialMedia("linkedin")}
        title="Share on Linked In"
        className={`${
          isBig ? "md:size-10 md:text-lg" : "md:size-6 md:text-sm "
        } size-10  bg-[#0a66c2] text-white  social-icon md:bg-transparent md:before:bg-[#0a66c2] border-[#0a66c2] md:text-[#0a66c2] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold`}
      >
        <FaLinkedinIn />
      </button>
      <button
        onClick={() => shareOnSocialMedia("twitter")}
        title="Share on Twitter"
        className={`${
          isBig ? "md:size-10 md:text-lg" : "md:size-6 md:text-sm "
        } size-10  bg-[#000] text-white  social-icon md:bg-transparent before:bg-[#000] border-[#000] md:text-[#000] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold`}
      >
        <FaXTwitter />
      </button>
      {isPrint && (
        <button
          onClick={() => reactToPrintFn()}
          title="Print this page" 
          className={`${
            isBig ? "md:size-10 md:text-lg" : "md:size-6 md:text-sm "
          } size-10  bg-[#2ea5dd] text-white  social-icon md:bg-transparent md:before:bg-[#2ea5dd] border-[#2ea5dd] md:text-[#2ea5dd] hover:text-white hover:border-none transition-all duration-200 ease-in rounded-full flex justify-center items-center  text-xl border font-semibold`}
        >
          <IoPrint />
        </button>
      )}
    </div>
  );
};

export default SocialShare;
