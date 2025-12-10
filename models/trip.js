const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
  destination: String,
  year: Number,
  activities: String,
  haveBeenThere: Boolean,
});

const Trip = mongoose.model("Trip", tripSchema);

module.exports = Trip;
