import { pool } from "./db.js";

async function testConnection(){
  try{
    const response = await pool.query("SELECT * FROM users")
    console.log("Banco conectado -> ", response.rows[0]);
  } catch(err) {
    console.error("Erro ao se conectar com o banco -> ", err)
  }
}

testConnection()