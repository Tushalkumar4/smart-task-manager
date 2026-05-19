const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES
const taskRoutes = require("./routes/taskRoutes");

app.use("/api/tasks", taskRoutes);

// MONGODB CONNECTION
mongoose.connect(
 mongoose.connect(
  "mongodb+srv://admin:admin123@cluster0.uuqkk9s.mongodb.net/taskdb?retryWrites=true&w=majority&appName=Cluster0"
)
)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});

// SERVER
app.listen(5000, () => {
  console.log("Server Started");
});