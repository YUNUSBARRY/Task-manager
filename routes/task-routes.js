const express = require("express");
const router = express.Router();
const tasks = require('../controllers/Task')

router.route("/")
  .get(tasks.getAllTasks)
  .post(tasks.createTask);

router.route('/:taskId')
  .get(tasks.getTask)
  .patch(tasks.updateTask)
  .delete(tasks.deleteTask)

router.route('/:taskId/edit')
  .get(tasks.editTaskForm)

module.exports = router;