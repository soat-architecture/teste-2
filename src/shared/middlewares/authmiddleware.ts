import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import {ApiInternalError, ForbiddenError} from "../errors/ApiError";

const JWT_SECRET = process.env.JWT_SECRET as string;

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        const forbiddenError = new ForbiddenError();
        return res.status(forbiddenError.statusCode).json({
            message: forbiddenError.message
        });
    }

    const [, token] = authHeader.split(" ");

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as { id: number };
        (req as any).userId = decoded.id;
        next();
    } catch (err) {
        const forbiddenError = new ForbiddenError();
        return res.status(forbiddenError.statusCode).json({
            message: forbiddenError.message
        });
    }
}
