import { NextResponse } from "next/server";
import pool from "@/dbConnect/connect";

export async function GET(req,{params}) {
   
  try {
    // Ensure the table name is passed correctly
    // const tableQueryFrom = req.nextUrl.searchParams.get("table"); 
    let queryTableName = `tbl_${params.key}`;

    // if (params.key === 'college') {
    //   queryTableName = 'tbl_college';
    // }
    

    // Fetch all data from the database
    // const [rows] = await pool.query(SELECT COUNT(*) AS count FROM ${queryTableName});
    // const numbers = rows[0].count



    // Fetch data from the external API
    const response = await fetch(`https://api.admissionwala.com/api/get_count/${queryTableName}`, { method: "GET" });

    if (!response.ok) {
      throw new Error(`Failed to fetch from external API. Status: ${response.status}`);
    }

    // Parse the response data
    const data = await response.json();
    

    // Return the fetched data as JSON
    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    // Log error and send a response with status 500
    console.error("Database query error:", error);
    return NextResponse.json(
      { error: `Failed to fetch count of tbl_${params?.tableName || "unknown"}` },
      { status: 500 }
    );
  }
}
