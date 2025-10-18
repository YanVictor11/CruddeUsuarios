import { pool } from "../config/db.js"; 

export async function getUserByIdDB(id) {
    try {
        
        const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
        return result.rows[0]; // Retorna apenas o primeiro resultado
    } catch (error) {
        console.error("Erro ao executar query de READ ONE:", error);
        throw error; 
    }
}

// --- READ ALL ---
export async function getAllUsersDB() {
    try {
        const result = await pool.query("SELECT * FROM users");
        return result.rows;
    } catch (error) {
        console.error("Erro ao executar query de READ ALL:", error);
        throw error;
    }
}

//  CREATE
export async function createUserDB(user) {
    const SQL = `
        INSERT INTO users (name, email, age, status)
        VALUES ($1, $2, $3, $4)
    `;
    // Garante que os valores são passados como array de itens separados (name, email, age, status)
    const values = [user.name, user.email, user.age, user.status]; 
    try {
        await pool.query(SQL, values);
    } catch (error) {
        console.error("Erro ao executar query de CREATE:", error);
        throw error; 
    }
}

//  UPDATE
export async function updateUserDB(id, name, email, age, status) {
    const SQL = `
        UPDATE users SET name=$1, email=$2, age=$3, status=$4 
        WHERE id=$5 
        RETURNING *
    `;
    const values = [name, email, age, status, id];
    try {
        const result = await pool.query(SQL, values);
        return result.rows[0];
    } catch (error) {
        console.error("Erro ao executar query de UPDATE:", error);
        throw error;
    }
}

//  DELETE 
export async function deleteUserDB(id) {
    try {
        await pool.query("DELETE FROM users WHERE id = $1", [id]);
    } catch (error) {
        console.error("Erro ao executar query de DELETE:", error);
        throw error;
    }
}
