import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// GET /api/blogs/latest
export async function GET() {
  try {
    const [blogs] = await pool.query(`
      SELECT 
        b.id,
        b.title,
        b.description,
        b.blog_image,
        b.publish_date,
        b.slug,
        b.views,
        b.likes,
        b.comments_count,
        b.tags,
        b.create_at,
        c.name AS name
      FROM tbl_blog b
      LEFT JOIN tbl_blog_category c ON b.category_id = c.id
      ORDER BY b.create_at DESC
      LIMIT 10
    `);

    return NextResponse.json({ success: true, data: blogs });
  } catch (error) {
    console.error("Error fetching latest blogs:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
