import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
    user?: {
        id: string;
        role: "admin" | "teacher" | "student";
    };
}

export const authenticate = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const token = authorization.split(" ")[1];
        const secret = process.env.JWT_SECRET;

        if (!token || !secret) {
            return res.status(401).json({
                message: "Invalid authentication"
            });
        }

        const decoded = jwt.verify(token, secret) as AuthRequest["user"];

        if (!decoded?.id || !decoded.role) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

        req.user = decoded;

        next();
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};