const mongoose = require("mongoose");

const binSchema = new mongoose.Schema({

  name: String,

  latitude: Number,

  longitude: Number,

  status: {

    type: String,

    default: "EMPTY"

  }

});

module.exports =
  mongoose.model("Bin", binSchema);