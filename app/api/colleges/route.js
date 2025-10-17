import { NextResponse } from "next/server";
import pool from "@/dbConnect/connect";

export async function GET(req) {
  const startIndex = req.nextUrl.searchParams.get("start");
  const endIndex = req.nextUrl.searchParams.get("end");

  try {
    let response;
    // Fetch data from the external API
    if (!startIndex || !endIndex) {
      response = await fetch("https://api.admissionwala.com/api/college-listing-data?key=12321", {
        method: "GET",
      });
    } else {
      const fullUrl = `https://api.admissionwala.com/api/college-listing-data?key=12321&start=${startIndex}&end=${endIndex}`;
      response = await fetch(fullUrl, {
        method: "GET",
      });
    }

    if (!response.ok) {
      throw new Error(
        `Failed to fetch from external API. Status: ${response.status}`
      );
    }

    // Parse the response data
    const {data,total_college_count}  = await response.json();

    // Return the fetched data as JSON
    return NextResponse.json({data,total_college_count}, { status: 200 });
  } catch (error) {
    // Log error and send a response with status 500
    console.error("Database query error:", error);
    return NextResponse.json(
      { error: `Failed to fetch count of tbl_${query || "unknown"}` },
      { status: 500 }
    );
  }
}
