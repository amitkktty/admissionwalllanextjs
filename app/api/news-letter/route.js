import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// POST request handler to add user to the tbl_news_letter_users table
export async function POST(request) {
  try {
    // Extract data from the request body
    const { email, number, course } = await request.json();

    // Check if all required fields are provided
    if (!email || !number || !course) {
      return NextResponse.json(
        { success: false, error: "All fields (email, number, course) are required" },
        { status: 400 }
      );
    }

    // Validate the mobile number using a simple regex
    const phoneRegex = /^[0-9]{10}$/; // Adjust this based on your phone number format
    if (!phoneRegex.test(number)) {
      return NextResponse.json(
        { success: false, error: "Invalid mobile number. It must contain exactly 10 digits." },
        { status: 400 }
      );
    }

    // Insert the data into the tbl_news_letter_users table
    const query = `
      INSERT INTO tbl_news_letter_users (email, mobile_number, course)
      VALUES (?, ?, ?)
    `;
    const values = [email, number, course];

    // Execute the query
    const [result] = await pool.query(query, values);

    // Return a success response
    return NextResponse.json({ success: true, message: "Successfully Subscribed" });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
