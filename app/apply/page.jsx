"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const Page = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  useEffect(() => {
    if (!id) {
      router.replace("/application-form");
    }
  }, [id, router]);

  return <div>apply</div>;
};

export default Page;
