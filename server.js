// IMPORT MODULE
const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const methodOverride = require("method-override"); // PUT, DELETE method to override the POST
const morgan = require("morgan"); //
const path = require("path");

// GLOBAL VARIABLE
const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

const Trip = require("./models/trip.js");
const authController = require("./controllers/auth.js");

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});

// MIDDLEWARE

app.use(express.urlencoded({ extended: false })); //// Parse form data and add it to req.body
app.use(methodOverride("_method")); // Allow HTML forms to use PUT and DELETE (via ?_method=PUT)
app.use(morgan("dev")); // Log incoming requests (method, URL, status)
// new code below this line
app.use(express.static(path.join(__dirname, "public")));
app.use("/auth", authController);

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
  res.redirect("/trips");
});

// INDEX ROUTE
app.get("/trips", async (req, res) => {
  const allTrips = await Trip.find().sort({ year: 1 });
  console.log(allTrips);
  res.render("trips/index.ejs", { trips: allTrips });
});

// SHOW ROUTE
app.get("/trips/:tripId", async (req, res) => {
  const foundTrip = await Trip.findById(req.params.tripId);
  res.render("trips/show.ejs", { trip: foundTrip });
});

// DELETE ROUTE
app.delete("/trips/:tripId", async (req, res) => {
  await Trip.findByIdAndDelete(req.params.tripId);
  res.redirect("/trips");
});

// Edit ROUTE
app.get("/trips/:tripId/edit", async (req, res) => {
  const foundTrip = await Trip.findById(req.params.tripId);
  console.log(foundTrip);
  res.render("trips/edit.ejs", { trip: foundTrip });
});

app.put("/trips/:tripId", async (req, res) => {
  if (req.body.haveBeenThere === "on") {
    req.body.haveBeenThere = true;
  } else {
    req.body.haveBeenThere = false;
  }
  await Trip.findByIdAndUpdate(req.params.tripId, req.body); // Update the trip in the database
  res.redirect(`/trips/${req.params.tripId}`);
});
