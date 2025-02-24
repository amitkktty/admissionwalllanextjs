import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM tbl_college");

    return NextResponse.json({ success: true, data: rows }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
