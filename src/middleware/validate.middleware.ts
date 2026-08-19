import {
  type Request,
  type Response,
  type NextFunction,
  type RequestHandler
} from 'express';

import * as z from 'zod';

export const validateBody = <
T extends z.ZodType
>(
  schema: T
): RequestHandler<
  any,
  any,
  z.output<T>
> => {

  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    
    const result =
      schema.safeParse(req.body);

    if ( !result.success ) {
      
      res.status(400).json({
        message: "Invalid request body",
        errors: result.error.issues
      });

      return;
    }

    req.body = result.data;

    next();
  };
};