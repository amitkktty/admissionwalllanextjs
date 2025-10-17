import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
  
    const [rows] = await pool.query("SELECT id,course_name as name,slug FROM tbl_course");

    
    return NextResponse.json({ success: true, data: rows});
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}  