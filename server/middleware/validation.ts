import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export function validateRequest(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error: any) {
      const errors = error.errors?.map((err: any) => ({
        field: err.path.join("."),
        message: err.message,
      })) || [{ message: "Validation failed" }];
      
      return res.status(400).json({ 
        message: "Validation failed", 
        errors 
      });
    }
  };
}