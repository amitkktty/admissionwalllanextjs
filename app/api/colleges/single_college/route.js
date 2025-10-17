import { NextResponse } from "next/server";
import qs from "qs";

export async function GET(req) {
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const searchId = req.nextUrl.searchParams.get("id");

  try {
    // Define API requests
    const collegeDetailsRequest = fetch(
      `${server_url}/college-by-id?table_name=tbl_college&college_id=${searchId}&key=12321`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer 12321`,
        },
        body: qs.stringify({
          key: "12321", // Replace with your dynamic key
          id: searchId,
        }),
      }
    );

    const collegeCourseDetailsRequest = fetch(
      `${server_url}/college-course-by-id?key=12321&id=${searchId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: qs.stringify({
          key: "12321",
          id: searchId,
        }),
      }
    );

    // Execute both API calls concurrently
    const [collegeDetailsResponse, collegeCourseDetailsResponse] =
      await Promise.all([collegeDetailsRequest, collegeCourseDetailsRequest]);

    // Check responses for errors
    if (!collegeDetailsResponse.ok || !collegeCourseDetailsResponse.ok) {
      throw new Error(
        `Failed to fetch from one or both external APIs. Statuses: ${collegeDetailsResponse.status} & ${collegeCourseDetailsResponse.status}`
      );
    }

    // Parse responses
    const collegeDetailsData = await collegeDetailsResponse.json();
    const collegeCourseDetailsData = await collegeCourseDetailsResponse.json();

    console.log("collegeCourseDetailsData1254215222555", collegeDetailsData);

    // Merge the responses into one
    const combinedData = {
      collegeDetails: collegeDetailsData?.data || null,
      collegeCourseDetails: collegeCourseDetailsData.data || null,
    };

    // Return the combined response
    return NextResponse.json(combinedData, { status: 200 });
  } catch (error) {
    console.error("Error fetching data:", error);
    return NextResponse.json(
      { error: "Failed to fetch college details or courses" },
      { status: 500 }
    );
  }
}
