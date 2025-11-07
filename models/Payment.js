import db from "./db.js";

class Payment {
  static async create(data) {
    const result = await db.query(
      `INSERT INTO payments (total_amount, payment_status, payment_method, 
       transaction_id, payment_date, created_at) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [
        data.total_amount,
        data.payment_status || "PENDING",
        data.payment_method,
        data.transaction_id,
        new Date().toISOString(),
        new Date().toISOString(),
      ]
    );
    return result.rows[0];
  }
}

export default Payment;

