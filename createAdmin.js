require("dotenv").config();
const { createUser } = require("./models/user");
const { pool } = require("./database/postgres");

const createAdmin = async () => {
  try {
    // Create table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Add OTP columns if they don't exist
    await pool.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS otp VARCHAR(10),
      ADD COLUMN IF NOT EXISTS otp_expires TIMESTAMP;
    `);

    // You can change these details
    const newAdmin = await createUser("Admin User", "suraj261102@gmail.com", "admin123", "admin");
    console.log("Admin created successfully:", newAdmin);
  } catch (error) {
    console.error("Error creating admin:", error.message);
  } finally {
    pool.end();
  }
};

createAdmin();