const mongoose = require("mongoose");

const connectDB = (url) => {
  return mongoose.connect(url)
  .then(() => console.log("Connection to mongoDB established..."))
  .catch((err) => console.log(`Failed to connect to mongoDB ${err}`));
}

module.exports = connectDB