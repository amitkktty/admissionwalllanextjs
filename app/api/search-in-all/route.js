import pool from "@/dbConnect/connect";
import { NextResponse } from "next/server";

// Array of table names to exclude from the search
const excludeTables = ['admin', 'logs', 'temporary_data'];

export async function GET(req) {
  try {
    // Step 1: Get the searchTerm from the query parameters
    // const { searchTerm } = req.nextUrl.searchParams;
    const searchTerm = req.nextUrl.searchParams.get("q");

    // If no search term is provided, return an error
    if (!searchTerm) {
      return NextResponse.json({ success: false, error: "No search term provided" }, { status: 400 });
    }

    // Step 2: Get all tables and columns in the database, excluding certain tables
    const [columns] = await pool.query(`
      SELECT TABLE_NAME, COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_SCHEMA = 'admissionwala' AND TABLE_NAME NOT IN (?)`, 
      [excludeTables]
    );

    // Step 3: Group columns by table
    const tables = columns.reduce((acc, col) => {
      if (!acc[col.TABLE_NAME]) acc[col.TABLE_NAME] = [];
      acc[col.TABLE_NAME].push(col.COLUMN_NAME);
      return acc;
    }, {});

    // Step 4: Build the dynamic search query
    let sqlQuery = '';
    const searchValues = [];
    Object.keys(tables).forEach((table, tableIndex) => {
      tables[table].forEach((column, index) => {
        const condition = `${table}.${column} LIKE ?`;
        searchValues.push(`%${searchTerm}%`);
        sqlQuery += (index > 0 || tableIndex > 0 ? ' OR ' : '') + condition;
      });
    });

    // If no tables are left to search, return early
    if (!sqlQuery) {
      return NextResponse.json({ success: false, error: "No tables to search after exclusions" }, { status: 400 });
    }

    // Step 5: Add table name and matching row IDs to query
    sqlQuery = `SELECT 'table_name' AS table_name, id, ${sqlQuery} FROM ( ${sqlQuery} ) AS search_results`;

    // Step 6: Execute the dynamic query
    const [results] = await pool.query(sqlQuery, searchValues);

    // Step 7: Return the results
    return NextResponse.json({ success: true, data: results });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

