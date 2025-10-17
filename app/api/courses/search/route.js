import { NextResponse } from "next/server";
import pool from "@/dbConnect/connect";

export async function GET(req) {
  const query = req.nextUrl.searchParams.get("query");

  try {
    const fullUrl = `https://api.admissionwala.com/api/test-filter-data-lisiting?table_name=tbl_course&columns=course_name,id,course_short_name&search_query=${query}`;
    const response = await fetch(fullUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer 12321`,
        },
      });
    if (!response.ok) {
      throw new Error(
        `Failed to fetch from external API. Status: ${response.status}`
      );
    }
    // Parse the response data
    const { data } = await response.json();

    // Return the fetched data as JSON
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    // Log error and send a response with status 500
    console.error("Database query error:", error);
    return NextResponse.json(
      { error: `Failed to fetch count of tbl_${query || "unknown"}` },
      { status: 500 }
    );
  }
}
