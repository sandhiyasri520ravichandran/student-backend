const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const app = express();
app.use(cors());
app.use(express.json());
/*
=========================
DATABASE CONNECTION
=========================
*/
const db = new sqlite3.Database("./database.db", (err) => {
    if (err) {
        console.log(err.message);
    }
    else {
        console.log("Connected to SQLite Database");
    }
});
/*
=========================
CREATE TABLE
=========================
*/
db.run(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        age INTEGER,
        phone TEXT,
        department TEXT
    )
`);
/*
=========================
REGISTER STUDENT
=========================
*/
app.post("/register", (req, res) => {
    const {
        name,
        email,
        age,
        phone,
        department
    } = req.body;
    /*
    =========================
    SIMPLE VALIDATION
    =========================
    */
    if (!name || !email || !age || !phone || !department) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }
    const sql = `
        INSERT INTO students
        (name, email, age, phone, department)
        VALUES (?, ?, ?, ?, ?)
    `;
    db.run(
        sql,
        [name, email, age, phone, department],
        function(err) {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }
            res.json({
                message: "Student Registered Successfully"
            });
        }
    );
});
/*
=========================
GET ALL STUDENTS
=========================
*/
app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";
    db.all(sql, [], (err, rows) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database Error"
            });
        }
        res.json(rows);
    });
});
/*
=========================
SERVER
=========================
*/const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

   console.log(`Server running on port ${PORT}`);
});