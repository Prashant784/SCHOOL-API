
const db = require("../db");


exports.addStudent = (req, res) => {
  const { name, email, age } = req.body;
  const sql = "INSERT INTO schooldb.students (name, email, age) VALUES (?, ?, ?)";
  db.query(sql, [name, email, age], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    console.log("Inserted:", { id: result.insertId, name, email, age });
    res.status(201).json({ id: result.insertId, name, email, age });
  });
};


exports.getStudents = (req, res) => {
  const sql = "SELECT * FROM schooldb.students";
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};


exports.getStudentById = (req, res) => {
  const sql = "SELECT * FROM schooldb.students WHERE id = ?";
  db.query(sql, [req.params.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) return res.status(404).json({ message: "Student not found" });
    res.json(rows[0]);
  });
};


exports.updateStudent = (req, res) => {
  const { name, email, age } = req.body;
  const sql = "UPDATE schooldb.students SET name = ?, email = ?, age = ? WHERE id = ?";
  db.query(sql, [name, email, age, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Student not found" });
    console.log("Updated:", { id: req.params.id, name, email, age });
    res.json({ id: req.params.id, name, email, age });
  });
};


exports.deleteStudent = (req, res) => {
  const sql = "DELETE FROM schooldb.students WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Student not found" });
    console.log("Deleted student with ID:", req.params.id);
    res.json({ message: "Student deleted" });
  });
};
