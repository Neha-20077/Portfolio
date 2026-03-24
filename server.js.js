const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// DATABASE CONNECTION
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "tiger123",
    database: "portfolio"
});

db.connect((err) => {
    if (err) throw err;
    console.log("Connected to MySQL");
});

// FORM SUBMIT
app.post('/submit', (req, res) => {
    const { name, email, message } = req.body;

    const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
    db.query(sql, [name, email, message], (err) => {
        if (err) throw err;
        res.send("Message Saved!");
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});