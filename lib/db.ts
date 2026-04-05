import sqlite3 from "sqlite3";

export type UserRecord = {
  id: number;
  email: string;
  password: string;
  role: string;
  createdAt: string;
};

const sqlite = sqlite3.verbose();
const db = new sqlite.Database("data/backoffice.sqlite");

db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL,
      createdAt TEXT NOT NULL
    )`
  );
});

export function findUserByEmail(email: string): Promise<UserRecord | undefined> {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT id, email, password, role, createdAt FROM users WHERE email = ?`,
      [email.toLowerCase()],
      (err, row) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(row as UserRecord | undefined);
      }
    );
  });
}

export function createUser(email: string, password: string, role = "admin"): Promise<UserRecord> {
  return new Promise((resolve, reject) => {
    const createdAt = new Date().toISOString();
    db.run(
      `INSERT INTO users (email, password, role, createdAt) VALUES (?, ?, ?, ?)`,
      [email.toLowerCase(), password, role, createdAt],
      function (err) {
        if (err) {
          reject(err);
          return;
        }

        resolve({
          id: this.lastID,
          email: email.toLowerCase(),
          password,
          role,
          createdAt,
        });
      }
    );
  });
}
