import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError } from 'zod';

// Function name updated to 'validation' instead of 'validate'
export const validation = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          errors: error.errors.map((err) => ({
            field: err.path.join('.').replace(/^(body|params|query)\./, ''),
            message: err.message,
          })),
        });
        return;
      }
      next(error);
    }
  };
};