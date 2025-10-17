import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// POST request handler to save a user question and return the question ID
export async function POST(request) {
  try {
    // Extract data from the request body
    const { userId, question } = await request.json();

    // Check if both required fields are provided
    if (!userId || !question) {
      return NextResponse.json(
        { success: false, error: "Both userId and question are required" },
        { status: 400 }
      );
    }

    // Insert the data into the `tbl_questions` table
    const query = `
      INSERT INTO tbl_ask_question (user_id, question)
      VALUES (?, ?)
    `;
    const values = [userId, question];

    // Execute the query
    const [result] = await pool.query(query, values);

    // The inserted questionId will be returned in `result.insertId` (assuming it's an auto-increment field)
    const questionId = result.insertId;

    // Return the questionId as a success response
    return NextResponse.json({
      success: true,
      questionId,
      message: "Question submitted successfully",
    });
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
