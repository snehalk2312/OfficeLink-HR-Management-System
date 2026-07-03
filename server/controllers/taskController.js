import Task from "../models/Task.js";

// ======= Assign task (admin/manager) =======
export const assignTask = async (req, res, next) => {
  try {
    const { title, description, assignedTo, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      assignedTo,
      assignedBy: req.user.id, // IMPORTANT: id, not _id
      dueDate,
    });

    const populatedTask = await Task.findById(task._id)
      .populate("assignedTo", "name email employeeId")
      .populate("assignedBy", "name email");

    res.status(201).json(populatedTask);
  } catch (error) {
    next(error);
  }
};

// ======= All tasks (admin) =======
export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "name email employeeId")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// ======= Tasks assigned by this manager/admin =======
export const getManagerTasks = async (req, res, next) => {
  try {
    const managerId = req.user.id; // IMPORTANT

    const tasks = await Task.find({ assignedBy: managerId })
      .populate("assignedTo", "name email employeeId")
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// ======= Tasks assigned to this employee (role-protected /employee) =======
export const getEmployeeTasks = async (req, res, next) => {
  try {
    const employeeId = req.user.id; // IMPORTANT

    const tasks = await Task.find({ assignedTo: employeeId })
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// ======= My tasks (for logged-in user, /my-tasks) =======
export const getMyTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id }) // IMPORTANT
      .populate("assignedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// ======= Update task status (employee) =======
export const updateTaskStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = status || task.status;
    task.employeeNote = note ?? task.employeeNote;

    if (status === "completed") {
      task.completionDate = new Date();
    }

    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate("assignedTo", "name email employeeId")
      .populate("assignedBy", "name email");

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};