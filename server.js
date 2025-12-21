// IMPORT MODULE
const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const methodOverride = require("method-override"); // PUT, DELETE method to override the POST
const morgan = require("morgan"); //
const path = require("path");
const session = require("express-session");
const Trip = require("./models/trip.js");
const authController = require("./controllers/auth.js");
const tripController = require("./controllers/trips.js");

// GLOBAL VARIABLE
const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

// MIDDLEWARE

app.use(express.urlencoded({ extended: false })); //// Parse form data and add it to req.body
app.use(methodOverride("_method")); // Allow HTML forms to use PUT and DELETE (via ?_method=PUT)
app.use(morgan("dev")); // Log incoming requests (method, URL, status)

app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  })
);

app.use("/auth", authController);
app.use("/trips", tripController);

// HOME ROUTES
app.get("/", (req, res) => {
  res.render("home.ejs", { user: req.session.user });
});

// APP LISTENER
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
