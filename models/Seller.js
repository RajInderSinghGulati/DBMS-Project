import db from "./db.js";
import bcrypt from "bcrypt";

class Seller {
  static async findByEmail(email) {
    const result = await db.query("SELECT * FROM sellers WHERE email = $1", [email]);
    return result.rows[0];
  }

  static async create(data) {
    const hash = await bcrypt.hash(data.password, 10);
    const result = await db.query(
      `INSERT INTO sellers (full_name, email, password, phone, business_name, business_address) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [data.full_name, data.email, hash, data.phone, data.business_name, data.business_address]
    );
    return result.rows[0];
  }

  static async verifyPassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

export default Seller;

