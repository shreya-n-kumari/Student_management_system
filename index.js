require("dotenv").config();
const express = require("express");
const connectDB = require("./dbconnection/db");
const Student = require("./models/Students");
 
const app = express();
app.use(express.json());
connectDB();
 
app.post("/students", async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
});
 
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});
 
app.listen(process.env.PORT, () =>
  console.log(`API on port ${process.env.PORT}`)
);
