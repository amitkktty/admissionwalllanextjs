import { formatString } from "@/app/helperFuncions";
import Link from "next/link";
import React from "react";

const ArticleCard = ({object}) => {
  // {
  //   "id": 1,
  //   "title": "The Future of Artificial Intelligence in Healthcare",
  //   "date": "2025-02-17",
  //   "time": "10:30 AM",
  //   "category": "Technology",
  //   "desc": "Artificial Intelligence is transforming the healthcare industry by improving diagnostics, personalized treatment, and patient care.",
  //   "img": "https://example.com/images/ai-healthcare.jpg"
  // },

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return (
    <Link data-aos='fade-up' href={`/news/${object.id+'-'+formatString(object.title)}`} className="cursor-default  bg-white overflow-hidden p-2 rounded-md flex w-full flex-col md:flex-row gap-5 ">
      <img loading="lazy"
        className="w-[150px] rounded-md"
        src="https://images.pexels.com/photos/4132326/pexels-photo-4132326.jpeg?auto=compress&cs=tinysrgb&w=600"
        alt="article card"
      />
      <div className="w-full py-1">
        <Link href={`/news/${object.id+'-'+formatString(object.title)}`} className="text-lg font-semibold hover:underline">{object.title}</Link>
        <p className="text-sm text-[var(--muted-color)] line-clamp-3 md:line-clamp-2">{object.desc}</p>
         <p className="text-sm mt-3 text-[var(--muted-color)] flex gap-5 justify-between"><span>Category :- <Link href={`/news?category=${object.category}`} className="text-[var(--active-color)] hover:underline font-semibold">{object.category}</Link></span><span>{formatDate(object.date) + '  '+object.time}</span></p>
      </div>
    </Link>
  );
};

export default ArticleCard;
