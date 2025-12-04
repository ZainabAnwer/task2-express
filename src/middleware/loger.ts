import type { Request } from "express";
import type { Response } from "express";
import type { NextFunction } from "express";

const logger = (req: Request, res: Response, next: NextFunction) => {
  const time = new Date().toLocaleString();
  console.log(`[${time}]  ${req.method} ${req.url}`);
  next();
};

export default logger;
