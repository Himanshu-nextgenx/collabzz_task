import Task from "../models/task.model.js";

export const createTask = async (req, res) => {
  try {
    const { title, description, status, assignedTO } = req.body;
    const task = await Task.create({
      title,
      description,
      status,
      assignedTO,
      createdBy: req.user.id,
    });
    return res.status(201).json({
      message: "task created successfully",
      task,
    });
  } catch (err) {
    return res.status(400).json({
      message: "error in creating task " + err.message,
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const status = req.query.status;

    const filter = {};
    if (status) {
      filter.status = status;
    }
    const tasks = await Task.find({ createdBy: req.user.id, ...filter });

    return res.status(200).json({
      message: "tasks fetched successfully",
      tasks,
    });
  } catch (err) {
    return res.status(500).json({
      message: "unable to get tasks",
    });
  }
};

export const getSingleTask = async (req, res) => {
  try {
    const id = req.params.id;

    const task = await Task.findOne({ _id: id, createdBy: req.user.id });
    if (!task) {
      return res.status(404).json({
        message: "task not found ",
      });
    }
    res.json(task);
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

export const updateTaskById = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, status } = req.body;

    const upatedTask = await Task.findOneAndUpdate(
      { _id: id, createdBy: req.user.id },
      {
        title,
        description,
        status,
      },
      { new: true },
    );
    if (!upatedTask) {
      return res.status(404).json({
        message: "task not found",
      });
    }
    return res.status(200).json({
      message: "task updated successfully ",
      upatedTask,
    });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
};
export const deleteTask = async (req, res) => {
  try {
    const id = req.params.id;

    const deleted = await Task.findOneAndDelete({
      _id: id,
      createdBy: req.user.id,
    });
    if (!deleted) {
      return res.status(404).json({ message: "task not found" });
    }
    return res.status(200).json({
      message: "task deleted sucessfully",
      deleted,
    });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
};
