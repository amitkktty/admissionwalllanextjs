'use client'
import SmButton from "@/components/SmButton";
import useAppStore from "@/Store/useAppStore";
import Link from "next/link";

const Category = () => {
  const {
    fetchBlogCategory,
    blogCategories,
    fetchExams,
    exams,
    fetchBlogFilter,
    blogFilter,
    fetchStream,
    stream,
  } = useAppStore();

  return (
    <div className=" flex flex-wrap gap-1 mt-3 px-2">
      {blogCategories.map((item, index) => (
        <Link key={index} href={`/blogs?category=${item.id}`}>
          <SmButton object={item.name} />
        </Link>
      ))}
    </div>
  );
};

export default Category;
