import mysql from "mysql2";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",       
  password: "",     
  database: "admissioninnepal_db", 
}).promise(); 

export default pool;