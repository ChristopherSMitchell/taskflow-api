import {
  type Request,
  type Response,
  type NextFunction
} from 'express';

import {
  createTaskSchema,
  updateTaskSchema,
  type CreateTaskInput,
  type UpdateTaskInput
} from "../schemas/task.schema.ts";

import {
  type Task,
  type TaskParams,
  type TaskStatus
} from "../types/task.types.ts";

import { 
  randomUUID 
} from 'crypto';

import {
  TaskModel 
} from '../models/task.model.ts';

export const getTasks = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {

  try {

    const tasks = 
      await TaskModel.find();

    res.json(tasks);

  } catch (error: unknown) {

    next(error);
  }
};

export const createTask = async (
  req: Request<
    {}, 
    {}, 
    CreateTaskInput
  >,
  res: Response,
  next: NextFunction
): Promise<void> => {

  const {
    title,
    description,
    status
  } = req.body;

  try {

    const task = await TaskModel.create({
      title,
      description,
      status
    });

    res.status(201).json(task);

  } catch (error: unknown) {

    next(error);
  }
};

export const getTaskById = async (
  req: Request<TaskParams>,
  res: Response,
  next: NextFunction
): Promise<void> => {

  const { id } = req.params;

  try {

    const task = 
      await TaskModel.findOne({id});

    if ( !task ) {

      res.status(400).json({
        message: "task not found"
      });

      return;
    }

  res.json(task);

  } catch (error: unknown) {

    next(error);

  }

};

export const updateTask = async (
  req: Request<
    TaskParams,
    {}, 
    UpdateTaskInput
  >,
  res: Response,
  next: NextFunction
): Promise<void> => {

  const { id } = req.params;

  const updates = req.body;

  if ( Object.keys(updates).length === 0 ) {

    res.status(400).json({
      message: "no valid fields to update"
    });

    return;
  }

  try {

    const task =
      await TaskModel.findOneAndUpdate(
        { id },
        updates,
        { 
          returnDocument: "after",
          runValidators: true
        }
      );

    if ( !task ) {

      res.status(404).json({
        message: "task not found"
      });

      return;
    }

    res.json(task);

  } catch (error: unknown) {

    next(error);
  }
};

export const deleteTask = async (
  req: Request<TaskParams>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { id } = req.params;

  const task = await TaskModel.findOne({ id });

  if ( !task ) {
    res.status(404).json({
      message: "task not found"
    });

    return;
  }

  await TaskModel.findOneAndDelete({ id });

  res.json({
    message: "task deleted",
    task
  });

  next();
};