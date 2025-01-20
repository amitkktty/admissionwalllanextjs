// pages/api/colleges.js
import { NextResponse } from "next/server";
import pool from "@/dbConnect/connect";

export async function GET() {
    let dataQuery = 'tbl_college.college_name,tbl_college.popular_name,tbl_college.approved_by,tbl_college.recognized_by,tbl_college.naac_grade,tbl_college.established_year,tbl_college.logo,tbl_college.type_of_institute,tbl_college.display_rank,tbl_college.id,tbl_city.city_name'
  try {
    // Fetch all data from the database
    const [rows] = await pool.query(`SELECT ${dataQuery} FROM tbl_college LEFT JOIN tbl_city ON tbl_college.city_id = tbl_city.id LIMIT 30`);

    // Return data as JSON
    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    // Log error and send a response with status 500
    console.error("Database query error:", error);
    return NextResponse.json(
      { error: "Failed to fetch college data" },
      { status: 500 }
    );
  }
}
