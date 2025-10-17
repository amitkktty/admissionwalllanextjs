import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// GET /api/blog/sample-blog-slug
export async function GET(req, { params }) {
  try {
    const { slug } = params;

    if (!slug) {
      return NextResponse.json(
        { success: false, error: "Slug parameter is required" },
        { status: 400 }
      );
    }

    const [rows] = await pool.query(
      `SELECT * FROM tbl_blog WHERE slug = ? LIMIT 1`,
      [slug]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error("Blog fetch error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
