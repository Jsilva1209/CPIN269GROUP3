const db = require("./database");

console.log("🚀 Starting database setup...");

// USERS TABLE
db.run(
  `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL,
    time_zone TEXT NOT NULL
  )
`,
  (err) => {
    if (err) {
      console.error("❌ Error creating users table", err.message);
    } else {
      console.log("✅ Users table OK");
    }
  }
);

// TIME ENTRIES TABLE
db.run(
  `
  CREATE TABLE IF NOT EXISTS time_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    work_date TEXT NOT NULL,
    start_time_utc TEXT NOT NULL,
    end_time_utc TEXT NOT NULL,
    hours REAL NOT NULL,
    type TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )
`,
  (err) => {
    if (err) {
      console.error("❌ Error creating time_entries table", err.message);
    } else {
      console.log("✅ Time entries table OK");
    }
  }
);

// Close DB safely
db.close(() => {
  console.log("✅ Database setup complete");
});
