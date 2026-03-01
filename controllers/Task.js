// Import the Task model
const Task = require("../models/Task");


/*
|--------------------------------------------------------------------------
| GET ALL TASKS
|--------------------------------------------------------------------------
*/
module.exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({});

    return res.status(200).json({ tasks });

  } catch (error) {
    res.status(500).json({ msg: error });
  }
};


/*
|--------------------------------------------------------------------------
| CREATE A NEW TASK
|--------------------------------------------------------------------------
*/
module.exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);

    return res.status(201).json({ task });

  } catch (error) {
    res.status(500).json({ msg: error });
  }
};


/*
|--------------------------------------------------------------------------
| GET A SINGLE TASK
|--------------------------------------------------------------------------
*/
module.exports.getTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findOne({ _id: taskId });

    if (!task) {
      return res.status(404).json({
        msg: `No task with that Id: ${taskId}`,
      });
    }

    res.status(200).json({
      task, // 🔥 UPDATED (was: { msg: task })
    });

  } catch (error) {
    res.status(500).json({ msg: error });
  }
};


/*
|--------------------------------------------------------------------------
| UPDATE A TASK
|--------------------------------------------------------------------------
*/
module.exports.updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findOneAndUpdate(
      { _id: taskId },
      req.body,
      {
        new: true,          // 🔥 UPDATED (was: after: true)
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        msg: `No task with id: ${taskId}`,
      });
    }

    res.status(200).json({ task });

  } catch (error) {
    res.status(500).json({ msg: error });
  }
};


/*
|--------------------------------------------------------------------------
| DELETE A TASK
|--------------------------------------------------------------------------
*/
module.exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findOneAndDelete({ _id: taskId });

    if (!task) {
      return res.status(404).json({
        msg: `We do not have a task with id: ${taskId}`,
      });
    }

    res.status(200).json({
      task: null,
      status: "success",
    });

  } catch (error) {
    res.status(500).json({ msg: error });
  }
};


/*
|--------------------------------------------------------------------------
| EDIT TASK FORM
|--------------------------------------------------------------------------
*/
module.exports.editTaskForm = async (req, res) => {
  try { // 🛡 ADDED (you didn’t have try/catch here)

    const task = await Task.findOne({ _id: req.params.taskId });

    if (!task) {
      return res.status(404).json({
        data: `We could not find that task`,
      });
    }

    res.status(200).json({ task });

  } catch (error) { // 🛡 ADDED
    res.status(500).json({ msg: error });
  }
};