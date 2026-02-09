const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  zipCodes: {
    type: [Number],
    required: true,
  },
});

module.exports = mongoose.model("Driver", driverSchema);
