import db from "./db.js";

class Event {
  static async getAll() {
    const result = await db.query("SELECT * FROM events WHERE is_available = TRUE");
    return result.rows;
  }

  static async getById(id) {
    const result = await db.query("SELECT * FROM events WHERE event_id = $1", [id]);
    return result.rows[0];
  }
}

export default Event;

