const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(express.json());

// instruction: setup cors
app.use(cors());

// instruction: setup MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/cu6pa")
  .then(() => {
    // if mongodb is successfully connected
    console.log("MongoDB is connected");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

app.get("/", (req, res) => {
  res.send("Good luck with the exam!");
});

// instruction: setup routes
app.use("/events", require("./routes/event"));
app.use("/organizers", require("./routes/organizer"));
app.use("/registrations", require("./routes/registration"));

// Server listening
app.listen(port, () =>
  console.log(`Server started on http://localhost:${port}`)
);
