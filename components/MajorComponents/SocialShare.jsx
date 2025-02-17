"use client";
import React, { useState } from "react";

const defaultText = "Check out this amazing website!"; // Default share text

const SocialShare = () => {
  const [customText, setCustomText] = useState(defaultText);

  // Capture the current URL dynamically
  const currentUrl = window.location.href;

  const handleTextChange = (event) => {
    setCustomText(event.target.value);
  };

  const shareOnSocialMedia = (platform) => {
    const encodedText = encodeURIComponent(customText);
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

  return (
    <div className="p-4">
      <div className="mb-4">
        <label
          htmlFor="shareText"
          className="block text-sm font-medium text-gray-700"
        >
          Enter your custom share text:
        </label>
        <input
          type="text"
          id="shareText"
          value={customText}
          onChange={handleTextChange}
          className="mt-1 px-3 py-2 border rounded-md shadow-sm w-full"
        />
      </div>
      <div className="flex space-x-3">
        <button
          onClick={() => shareOnSocialMedia("facebook")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Share on Facebook
        </button>
        <button
          onClick={() => shareOnSocialMedia("twitter")}
          className="px-4 py-2 bg-blue-400 text-white rounded-lg"
        >
          Share on Twitter
        </button>
        <button
          onClick={() => shareOnSocialMedia("linkedin")}
          className="px-4 py-2 bg-blue-700 text-white rounded-lg"
        >
          Share on LinkedIn
        </button>
        <button
          onClick={() => shareOnSocialMedia("whatsapp")}
          className="px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          Share on WhatsApp
        </button>
        <button
          onClick={() => shareOnSocialMedia("google-news")}
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Share on Google News
        </button>
        <button
          onClick={() => shareOnSocialMedia("telegram")}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Share on Telegram
        </button>
      </div>
    </div>
  );
};

export default SocialShare;
