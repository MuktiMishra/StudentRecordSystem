const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Routes
app.use("/api/students", require("./routes/students"));

// MongoDB Connection
mongoose.connect("mongodb+srv://dbuser:d0QhwuhccrTpYlU0@cluster0.vasmary.mongodb.net/StudentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});