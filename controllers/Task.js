// Import the Task model
const Task = require("../models/Task");
const { asyncWrapper } = require("../middleware/async");
const { CustomAPIError, createCustomError } = require("../errors/custom-error");

/*
|--------------------------------------------------------------------------
| GET ALL TASKS
|--------------------------------------------------------------------------
*/
module.exports.getAllTasks = asyncWrapper(async (req, res, next) => {
  const tasks = await Task.find({});
  return res.status(200).json({ tasks });
});

/*
|--------------------------------------------------------------------------
| CREATE A NEW TASK
|--------------------------------------------------------------------------
*/
module.exports.createTask = asyncWrapper(async (req, res, next) => {
  const task = await Task.create(req.body);
  return res.status(201).json({ task });
});

/*
|--------------------------------------------------------------------------
| GET A SINGLE TASK
|--------------------------------------------------------------------------
*/
module.exports.getTask = asyncWrapper(async (req, res, next) => {
  const { taskId } = req.params;

  const task = await Task.findOne({ _id: taskId });

  if (!task) {
    return next(createCustomError(`No task with ID: ${taskId}`, 404))
  }

  res.status(200).json({
    task, // 🔥 UPDATED (was: { msg: task })});
  });
});

/*
|--------------------------------------------------------------------------
| UPDATE A TASK
|--------------------------------------------------------------------------
*/
module.exports.updateTask = asyncWrapper(async (req, res, next) => {
  const { taskId } = req.params;

  const task = await Task.findOneAndUpdate({ _id: taskId }, req.body, {
    new: true, // 🔥 UPDATED (was: after: true)
    runValidators: true,
  });

  if (!task) {
    return next(createCustomError(`No task with ID: ${taskId}`, 404))
  }

  res.status(200).json({ task });
});

/*
|--------------------------------------------------------------------------
| DELETE A TASK
|--------------------------------------------------------------------------
*/
module.exports.deleteTask = asyncWrapper(async (req, res, next) => {
  const { taskId } = req.params;

  const task = await Task.findOneAndDelete({ _id: taskId });

  if (!task) {
    return next(createCustomError(`No task with ID: ${taskId}`, 404))
  }

  res.status(200).json({
    task: null,
    status: "success",
  });
});

/*
|--------------------------------------------------------------------------
| EDIT TASK FORM
|--------------------------------------------------------------------------
*/
module.exports.editTaskForm = asyncWrapper(async (req, res, next) => {
  // 🛡 ADDED (you didn’t have try/catch here)

  const task = await Task.findOne({ _id: req.params.taskId });

  res.status(200).json({ task });
});
