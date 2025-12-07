const db = require("./database");
const bcrypt = require("bcrypt");

const seedUsers = async () => {
  const passwordEmployee = await bcrypt.hash("employee123", 10);
  const passwordManager = await bcrypt.hash("manager123", 10);

  db.run(
    `
    INSERT OR IGNORE INTO users (name, email, password_hash, role, time_zone)
    VALUES (?, ?, ?, ?, ?)
    `,
    ["John Employee", "employee@test.com", passwordEmployee, "EMPLOYEE", "America/New_York"]
  );

  db.run(
    `
    INSERT OR IGNORE INTO users (name, email, password_hash, role, time_zone)
    VALUES (?, ?, ?, ?, ?)
    `,
    ["Mary Manager", "manager@test.com", passwordManager, "MANAGER", "America/New_York"]
  );

  console.log("✅ Seed users added:");
  console.log("EMPLOYEE → employee@test.com / employee123");
  console.log("MANAGER  → manager@test.com / manager123");

  db.close();
};

seedUsers();
