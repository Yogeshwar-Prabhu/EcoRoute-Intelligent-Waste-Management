const express = require("express");
const router = express.Router();
const Bin = require("../models/Bin");

router.get("/", async (req, res) => {
  const bins = await Bin.find();
  res.json(bins);
});

router.post("/", async (req, res) => {
  const bin = new Bin(req.body);
  await bin.save();
  res.json(bin);
});

router.put("/:id", async (req, res) => {
  const updated = await Bin.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});

router.delete("/:id", async (req, res) => {

  try {

    await Bin.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Bin Deleted"
    });

  } catch (err) {

    res.status(500).json(err);

  }
});

module.exports = router;