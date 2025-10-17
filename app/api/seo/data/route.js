import { removeDoubleQuotes } from "@/app/helperFuncions";
import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// Expected URL: /api/seo-data?table=tbl_college&id=5

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const table = searchParams.get("table");
  const id = searchParams.get("id");
  const slug = searchParams.get("slug");

  if (!table || (!id && !slug)) {
    return NextResponse.json(
      { success: false, error: "Missing 'id' or 'slug' parameter" },
      { status: 400 }
    );
  }

  const fields = [
    "title",
    "description",
    "meta_title",
    "meta_keyword",
    "meta_description",
    "og_title",
    "og_description",
    "og_image",
  ];

  // Add alternate fields if it's the college table
  if (table === "tbl_college") {
    fields.push(
      "college_name as alternate_title",
      "banner as alternate_img",
      "about_college as alternate_description"
    );
  }
  if (table === "tbl_course") {
    fields.push(
      "course_name as alternate_title",
      "course_short_description as alternate_description"
    );
  }
  if (table === "tbl_exam") {
    fields.push(
      "exam_name as alternate_title",
      "short_description as alternate_description"
    );
  }

  try {
    const [rows] = await pool.query(
      `SELECT ${fields.join(", ")} FROM ${table} WHERE ${id ? "id = ?" : "slug = ?"} LIMIT 1`,
      [id || slug]
    );

    const seoData = rows[0] || {};

    const fullData = {
      title:
        removeDoubleQuotes(seoData.title) ||
        removeDoubleQuotes(seoData.alternate_title) ||
        "",
      description:
        removeDoubleQuotes(seoData.description) ||
        removeDoubleQuotes(seoData.alternate_description) ||
        "",
      meta_title:
        removeDoubleQuotes(seoData.meta_title) ||
        removeDoubleQuotes(seoData.alternate_title) ||
        "",
      meta_keyword: seoData.meta_keyword || "",
      meta_description:
        removeDoubleQuotes(seoData.meta_description) ||
        removeDoubleQuotes(seoData.alternate_description) ||
        "",
      og_title:
        removeDoubleQuotes(seoData.og_title) ||
        removeDoubleQuotes(seoData.alternate_title) ||
        "",
      og_description:
        removeDoubleQuotes(seoData.og_description) ||
        removeDoubleQuotes(seoData.alternate_description) ||
        "",
      og_image:
        removeDoubleQuotes(seoData.og_image) ||
        removeDoubleQuotes(seoData.alternate_img) ||
        "",
    };

    return NextResponse.json({ success: true, data: fullData });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
