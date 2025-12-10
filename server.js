// IMPORT MODULE
const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");

// GLOBAL VARIABLE
const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

const Trip = require("./models/trip.js");

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});

// MIDDLEWARE

app.use(express.urlencoded({ extended: false }));

// HOME ROUTES
app.get("/", (req, res) => {
  res.render("home.ejs");
});

// NEW ROUTES
app.get("/trips/new", (req, res) => {
  res.render("trips/new.ejs");
});

app.post("/trips", async (req, res) => {
  if (req.body.haveBeenThere === "on") {
    req.body.haveBeenThere = true;
  } else {
    req.body.haveBeenThere = false;
  }
  req.body.year = Number(req.body.year);
  await Trip.create(req.body);
  console.log(req.body);
  res.redirect("/trips/new");
});
