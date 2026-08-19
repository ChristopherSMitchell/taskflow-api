import { Schema, model } from 'mongoose';

import {
  type Task
} from '../types/task.types.ts';

const taskSchema = new Schema<Task>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      default: () => crypto.randomUUID()
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String
    },

    status: {
      type: String,
      enum: [
        'todo', 
        'in_progress', 
        'done'
      ],
      default: 'todo',
      required: true
    }
  },
  {
    timestamps: true,
    id: false,

    toJSON: {
      transform: (_document, returnedObject) => {
        const {
          _id,
          __v,
          ...cleanObject
        } = returnedObject;

        return cleanObject;
      }
    }
  }
);

export const TaskModel = 
  model<Task>(
    'Task', taskSchema
  );