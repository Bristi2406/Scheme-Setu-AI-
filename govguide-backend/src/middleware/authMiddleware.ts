import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import mongoose from 'mongoose';
import { findDemoUserById } from '../data/demoUsers';

export interface AuthRequest extends Request {
  user?: IUser;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
        return;
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any;

      if (mongoose.connection.readyState !== 1) {
        const demoUser = findDemoUserById(String(decoded.id));
        req.user = {
          _id: decoded.id,
          name: demoUser?.name || 'Demo User',
          email: demoUser?.email || 'demo@govguide.local',
          role: demoUser?.role || 'user',
          profile: demoUser?.profile || {},
          savedSchemes: demoUser?.savedSchemes || [],
        } as unknown as IUser;
        next();
        return;
      }

      const user = await User.findById(decoded.id).select('-passwordHash');
      if (user) {
        req.user = user;
        next();
      } else {
        res.status(401).json({ message: 'Not authorized, user not found' });
      }
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

export const optionalProtect = async (req: AuthRequest, _res: Response, next: NextFunction) => {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith('Bearer')) {
    next();
    return;
  }

  try {
    const token = authorization.split(' ')[1];
    if (!token) {
      next();
      return;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any;

    if (mongoose.connection.readyState !== 1) {
      const demoUser = findDemoUserById(String(decoded.id));
      if (demoUser) {
        req.user = {
          _id: decoded.id,
          name: demoUser.name,
          email: demoUser.email,
          role: demoUser.role,
          profile: demoUser.profile || {},
          savedSchemes: demoUser.savedSchemes || [],
          searchHistory: demoUser.searchHistory || [],
          recentlyViewedSchemes: demoUser.recentlyViewedSchemes || [],
        } as unknown as IUser;
      }
      next();
      return;
    }

    const user = await User.findById(decoded.id).select('-passwordHash');
    if (user) req.user = user;
  } catch {
    // Public endpoints should keep working even when an optional token is stale.
  }

  next();
};
