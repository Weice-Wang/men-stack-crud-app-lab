const express = require("express");
const router = express.Router();
const Trip = require("../models/trip");

// NEW ROUTES
router.get("/new", (req, res) => {
  res.render("trips/new.ejs");
});

router.post("/", async (req, res) => {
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
router.get("/", async (req, res) => {
  const allTrips = await Trip.find().sort({ year: 1 });
  console.log(allTrips);
  res.render("trips/index.ejs", { trips: allTrips });
});

// SHOW ROUTE
router.get("/:tripId", async (req, res) => {
  const foundTrip = await Trip.findById(req.params.tripId);
  if (req.session.user) {
    res.render("trips/show.ejs", { trip: foundTrip });
  } else {
    res.status(400).send("no user is logged");
  }
});

// DELETE ROUTE
router.delete("/:tripId", async (req, res) => {
  await Trip.findByIdAndDelete(req.params.tripId);
  res.redirect("/trips");
});

// Edit ROUTE
router.get("/:tripId/edit", async (req, res) => {
  const foundTrip = await Trip.findById(req.params.tripId);
  console.log(foundTrip);
  res.render("trips/edit.ejs", { trip: foundTrip });
});

router.put("/:tripId", async (req, res) => {
  if (req.body.haveBeenThere === "on") {
    req.body.haveBeenThere = true;
  } else {
    req.body.haveBeenThere = false;
  }
  await Trip.findByIdAndUpdate(req.params.tripId, req.body); // Update the trip in the database
  res.redirect(`/trips/${req.params.tripId}`);
});

module.exports = router;
