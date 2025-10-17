import { NextResponse } from "next/server";
import qs from "qs";

export async function GET(req) {
  const server_url = process.env.NEXT_PUBLIC_SERVER_URL;
//   const searchId = req.nextUrl.searchParams.get("id");

  try {


    const response = await fetch(`${server_url}/fetch-data-by-column?key=12321&table_name=tbl_exam&columns=id,short_name,exam_name,short_description,slug,long_description&condition=trending_exam,1`);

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
