const express = require("express");
const app = express();
const taskRoutes = require("./routes/task-routes");
const connectDB = require("./database/connect");
require("dotenv").config();

// if (process.env.NODE_ENV !== 'production') {
//   require('dotenv').config()
// }


const path = require("path");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.get("/hello", (req, res) => {
  res.send("Task manager");
});

app.use("/api/v1/tasks", taskRoutes);

const port = 3000;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`Server listening on port ${port}...`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
