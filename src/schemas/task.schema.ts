import * as z from "zod";

export const taskStatusSchema = z.enum([
  "todo",
  "in_progress",
  "done"
]);

export const createTaskSchema = z.object({
  title: z
  .string()
  .trim()
  .min(
    1,
    "Title must be at least 1 character long"
  ),

  description: z
    .string()
    .optional(),

    status: taskStatusSchema
      .optional()
      .default("todo")
});

export const updateTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(
      1,
      "Title must be at least 1 character long"
    )
    .optional(),

  description: z
    .string()
    .optional(),

  status: taskStatusSchema
    .optional()
});

export type CreateTaskInput = 
  z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = 
  z.infer<typeof updateTaskSchema>;