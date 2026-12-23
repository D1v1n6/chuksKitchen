import {Request, Response, NextFunction} from 'express';
import jwt from 'jsonwebtoken';

export const auth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader =  req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as jwt.JwtPayload;
        const userId = decoded.id;
        if (!userId) {
            return res.status(401).json({ message: 'Access denied. Invalid token.' });
        }
        req.userId = userId;
        console.log('Authenticated user ID:', userId);
        next();
    }
    catch (error) {
        console.error('Error verifying token:', error);
        return res.status(401).json({ message: 'Access denied. Invalid token.' });
    }
};