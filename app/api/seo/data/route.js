import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// Expected URL: /api/seo-data?table=tbl_college&id=5

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const table = searchParams.get("table");
  const id = searchParams.get("id");

  // Validate table and id
  if (!table || !id) {
    return NextResponse.json(
      { success: false, error: "Missing 'table' or 'id' parameter" },
      { status: 400 }
    );
  }

  // Define allowed columns
  const fields = [
    "title",
    "description",
    "meta_title",
    "meta_keyword",
    "meta_description",
    "og_title",
    "og_description",
    "og_image",
    // "custom_field_id",
    // "custom_field_value",
  ];

  try {
    // IMPORTANT: Never directly inject table names into queries. This is dangerous.
    // You must validate allowed table names to avoid SQL injection.
    // const allowedTables = ["tbl_college"]; // Add other allowed tables here

    // if (!allowedTables.includes(table)) {
    //   return NextResponse.json(
    //     { success: false, error: "Unauthorized table access" },
    //     { status: 403 }
    //   );
    // }

    // Query the SEO fields
    const [rows] = await pool.query(
      `SELECT ${fields.join(", ")} FROM ${table} WHERE id = ? LIMIT 1`,
      [id]
    );

    const seoData = rows[0] || {};

    // Ensure all keys are present, even if empty
    const fullData = fields.reduce((acc, key) => {
      acc[key] = seoData[key] || "";
      return acc;
    }, {});

    return NextResponse.json({ success: true, data: fullData });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
