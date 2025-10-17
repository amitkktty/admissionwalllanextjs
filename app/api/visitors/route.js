import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// POST request handler to add/increment monthly visitor count
export async function POST() {
  try {
    const now = new Date();
    const currentMonth = now.getMonth() + 1; // JS months are 0-based
    const currentYear = now.getFullYear();

    // Step 1: Check if there's already an entry for current month & year
    const [existingRows] = await pool.query(
      `
      SELECT id, count FROM tbl_visitors 
      WHERE MONTH(created_at) = ? AND YEAR(created_at) = ?
      `,
      [currentMonth, currentYear]
    );

    if (existingRows.length > 0) {
      // Step 2a: Row exists - update it by incrementing count
      const visitorId = existingRows[0].id;
      await pool.query(
        `UPDATE tbl_visitors SET count = count + 1 WHERE id = ?`,
        [visitorId]
      );
    } else {
      // Step 2b: No row - insert new one with count = 1
      await pool.query(
        `INSERT INTO tbl_visitors (count, created_at) VALUES (?, ?)`,
        [1, now]
      );
    }

    // Step 3: Get total count grouped by month and year
    const [monthlyTotals] = await pool.query(`
      SELECT 
        MONTH(created_at) AS month,
        YEAR(created_at) AS year,
        SUM(count) AS total_visitors
      FROM tbl_visitors
      GROUP BY YEAR(created_at), MONTH(created_at)
      ORDER BY YEAR(created_at), MONTH(created_at)
    `);

    return NextResponse.json({ success: true, data: monthlyTotals });
  } catch (error) {
    console.error("Visitor tracking error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
