import { NextResponse } from "next/server";
import qs from "qs";

export async function GET(req) {
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
  const searchId = req.nextUrl.searchParams.get("id");

  try {
    const response = await fetch(`${server_url}/college-by-id`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: qs.stringify({
        key: "12321", // Replace with your dynamic key
        id: searchId,
      }),
    });

    const rawResponse = await response.text();

    if (!response.ok) {
      throw new Error(`Failed to fetch from external API. Status: ${response.status}`);
    }

    const jsonData = JSON.parse(rawResponse);
    const data = jsonData?.data || null;

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error fetching data:", error);
    return NextResponse.json(
      { error: "Failed to fetch college details" },
      { status: 500 }
    );
  }
}
