import "express";

declare global {
  namespace Express {
    interface Request {
      // our property goes here
        userId?: string; // Add the userId property to the Request interface
    }
  }
}