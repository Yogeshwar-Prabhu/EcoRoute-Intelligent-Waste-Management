const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/ecoroute")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

module.exports = mongoose;

// const mysql = require('mysql2');

// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: 'Yogeshwar@MySQL',
//     database: 'ecoroute'
// });

// db.connect(err => {
//     if (err) {
//         console.log("DB Error:", err);
//     } else {
//         console.log("MySQL Connected");
//     }
// });

// module.exports = db;