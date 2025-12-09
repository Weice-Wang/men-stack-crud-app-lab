// IMPORT MODULE
const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");

// GLOBAL VARIABLE
const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});

// HOME ROUTES
app.get("/", (req, res) => {
  res.render("home.ejs");
});
