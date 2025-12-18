import {
  createTask,
  deleteTask,
  getMyTasks,
  updateTask,
} from "../controllers/task.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import express from "express";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getMyTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
