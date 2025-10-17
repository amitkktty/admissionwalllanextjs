import { getRequest } from "@/app/helperFuncions";
import NewsListingCard from "../NewsListingCard";





export default async function NewsListingCardDemo() {
  const newsList = await getRequest("/news/list");
  return (
    <div className="grid  gap-6 ">
      {newsList?.news?.map((news,index) => (
        <NewsListingCard key={index} object={news} />
      ))}
    </div>
  );
}