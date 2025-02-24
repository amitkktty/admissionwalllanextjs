import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const [rows] = await pool.query("SELECT id,city_name as name,city_logo as img FROM tbl_city WHERE top_city_status = 1");

    return NextResponse.json({ success: true, data: rows }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
