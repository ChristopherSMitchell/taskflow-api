import { Router } from "express";

import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from "../controllers/task.controller.ts";

import { 
  validateBody 
} from "../middleware/validate.middleware.ts";

import {
  createTaskSchema,
  updateTaskSchema,
  type UpdateTaskInput
} from "../schemas/task.schema.ts";

import {
  type TaskParams
} from "../types/task.types.ts";

const router = Router();

router.get("/", getTasks);

router.get("/:id", getTaskById);

router.post(
  "/", 
  validateBody(createTaskSchema),
  createTask
);

router.patch<
  TaskParams,
  any,
  UpdateTaskInput
>(
  "/:id", 
  validateBody(updateTaskSchema),
  updateTask
);

router.delete("/:id", deleteTask);

export default router;