require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db.js");
const Student = require("./models/student.js");
 
// CRUD IMPORTS (added in Steps 6-9)
 
const app = express();
app.use(express.json());
 
connectDB(); // connect to MongoDB Atlas when the server starts
 
// Home page: proves the server is running
app.get("/", (req, res) => {
  res.json({ message: "Student CRUD demo is running" });
});
 
 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
