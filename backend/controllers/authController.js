const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {

  const { username, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const admin = new Admin({
    username,
    password: hashed
  });

  await admin.save();

  res.json({
    message: "Admin Registered"
  });
};

exports.login = async (req, res) => {

  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });

  if (!admin) {
    return res.status(400).json({
      message: "Admin not found"
    });
  }

  const valid = await bcrypt.compare(password, admin.password);

  if (!valid) {
    return res.status(400).json({
      message: "Invalid password"
    });
  }

  const token = jwt.sign(
    { id: admin._id },
    "secretkey"
  );

  res.json({
    token
  });
};