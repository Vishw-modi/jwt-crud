import tasks from "../data/tasks.js";

function getMyTasks(req, res) {
  const myTask = tasks.filter((task) => task.userId === req.user.id);
  res.status(200).json(myTask);
}

function createTask(req, res) {
  const task = {
    id: Date.now(),
    title: req.body.title,
    userId: req.user.userId,
  };

  tasks.push(task);
  res.status(201).json(task);
}

function updateTask(req, res) {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  task.title = req.body.title;
  res.status(200).json(task);
}

function deleteTask(req, res) {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  tasks = tasks.filter((t) => t.id != req.params.id);
  res.status(204).json({ task, message: "Task deleted" });
}

export { getMyTasks, createTask, updateTask, deleteTask };
