import mysql from "mysql2";

const pool = mysql.createPool({
  host: "82.25.104.89",
  user: "admissionwala",       
  password: "DGS2AADbxszs2sbX",     
  database: "admissionwala", 
}).promise(); 

export default pool;