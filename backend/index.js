const express = require("express");
const db = require("../database");

const app = express();

app.get("/", (req, res) => {
  db.all("SELECT id, name, email, role, time_zone FROM users", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
