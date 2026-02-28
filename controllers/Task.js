const Task = require('../models/Task')

module.exports.getAllTasks = (req, res) => {
    res.send("All tasks");
  }

module.exports.createTask = (req, res) => {
    console.log(req.body)
    res.send("Post new Task");
  }

module.exports.getTask = (req, res) => {
    res.send("Single Task");
  }

module.exports.updateTask = (req, res) => {
    res.send("Edit Task");
  }

module.exports.deleteTask = (req, res) => {
    res.send("delete Task");
  }

module.exports.editTaskForm = (req, res) => {
  res.send('Edit form')
}