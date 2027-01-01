const authRoutes = require("./routes/authRoutes");
const express = require('express');
const cors = require('cors');
const db = require('./db');
const binRoutes = require('./routes/bins');

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.use('/api/bins', binRoutes);

app.get('/', (req, res) => {
    res.send("EcoRoute Backend Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});