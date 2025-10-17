import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// /api/get-id?table=tbl_pages&slugColumn=slug&slugValue=about-us&idColumn=id

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const table = searchParams.get("table");
    const slugColumn = searchParams.get("slugColumn") || "slug";
    const slugValue = searchParams.get("slugValue");
    const idColumn = searchParams.get("idColumn") || "id";

    if (!table || !slugColumn || !slugValue || !idColumn) {
      return NextResponse.json(
        { success: false, error: "Missing required query parameters" },
        { status: 400 }
      );
    }

    // // Protect against SQL injection by validating identifiers
    // const allowedTables = ["tbl_pages", "tbl_posts", "tbl_categories"]; // Add your allowed table names
    // const allowedColumns = ["slug", "url_slug", "page_slug"]; // Add your allowed column names

    // if (!allowedTables.includes(table) || !allowedColumns.includes(slugColumn)) {
    //   return NextResponse.json(
    //     { success: false, error: "Invalid table or column name" },
    //     { status: 400 }
    //   );
    // }

    // Use parameterized query for slugValue
    const [rows] = await pool.query(
      `SELECT ?? AS id FROM ?? WHERE ?? = ? LIMIT 1`,
      [idColumn, table, slugColumn, slugValue]
    );

    if (rows.length === 0) {
      return NextResponse.json({ success: false, message: "No match found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, id: rows[0].id });
  } catch (error) {
    console.error("Error fetching ID by slug:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
