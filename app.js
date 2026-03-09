const express = require("express");
const app = express();
const taskRoutes = require("./routes/task-routes");
const connectDB = require("./database/connect");
const errorHandlerMiddleware = require("./middleware/error-handler");
require("dotenv").config();

// if (process.env.NODE_ENV !== 'production') {
//   require('dotenv').config()
// }

const path = require("path");
const { notFound } = require("./middleware/not found");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes

app.use("/api/v1/tasks", taskRoutes);

app.use(notFound);

app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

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