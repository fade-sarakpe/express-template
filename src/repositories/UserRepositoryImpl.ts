import { pool } from "@/db";
import { User } from "@/models/user.model";
import { UserRepository } from "./UserRepository";

export class UserRepositoryImpl implements UserRepository {
  async findAll(): Promise<User[]> {
    const result = await pool.query(`
        SELECT
        json_agg(users.*) AS users,
        COUNT(*) AS "rowsCount",
        AVG(age)::int AS "avgAge"
        FROM users;`
      );
    return result.rows;
  }

  async findById(id: number): Promise<User | null> {
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    return result.rows[0] || null;
  }

  async create(user: User): Promise<User> {
    const result = await pool.query(
      "INSERT INTO users (name, email, age) VALUES ($1, $2, $3) RETURNING *",
      [user.name, user.email, user.age]
    );
    return result.rows[0];
  }
}
