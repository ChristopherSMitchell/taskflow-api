import {
  type RequestHandler
} from 'express';

export const notFoundHandler:
  RequestHandler = (
    req,
    res
  ): void => {
    res.status(404).json({
      message: "Route not found",
      method: req.method,
      path: req.originalUrl
    });
  };