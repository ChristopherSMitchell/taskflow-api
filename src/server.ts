import express, {
  type Request,
  type Response
} from 'express';


import {
  connectToDatabase
} from './config/database.ts';

import taskRoutes 
  from './routes/task.routes.ts';

import { 
  notFoundHandler 
} from './middleware/not-found.middleware.ts';

import {
  errorHandler
} from './middleware/error.middleware.ts';

const app = express();

const PORT = 
  Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/health", (
  req: Request,
  res: Response
) => {
  res.json({
    status: "ok",
    app: "TaskFlow API",
  });
});

app.use(
  "/tasks", 
  taskRoutes
);

app.use(notFoundHandler);

app.use(errorHandler);

const startServer = 
  async (): Promise<void> => {
  
    try {
      await connectToDatabase();
      
      app.listen(PORT, () => {
        console.log(
          `TaskFlow API is running on port ${PORT}`
        );
      });
      
    } catch (error: unknown) {
      
      console.error(
        "failed to start server:", 
        error
      );
      
      process.exit(1);
    }
  };

startServer();