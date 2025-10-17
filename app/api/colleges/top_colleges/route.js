import { NextResponse } from "next/server";
import pool from "@/dbConnect/connect";

export async function GET(req) {
  const courseId = req.nextUrl.searchParams.get("course_id");

  try {
    let response;
    // Fetch data from the external API
    if (!courseId) {
      response = await fetch("https://api.admissionwala.com/api/top-college", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer 12321", // Pass the token as Bearer
        },
      });
    } else {
      response = await fetch(
        `https://api.admissionwala.com/api/college-by-course_id?course_id=${courseId}&key=12321`,
        {
          method: "GET",
        }
      );
    }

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
