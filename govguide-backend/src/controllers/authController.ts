import { Request, Response } from 'express';
import { User } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { AuthRequest } from '../middleware/authMiddleware';
import { demoUsers, findDemoUserById } from '../data/demoUsers';

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
    expiresIn: '30d',
  });
};

const serializeUser = (user: {
  _id: unknown;
  name: string;
  email: string;
  role: string;
  profile?: unknown;
  savedSchemes?: unknown;
}, includeToken = true) => ({
  id: String(user._id),
  _id: String(user._id),
  name: user.name,
  email: user.email,
  role: user.role,
  profile: user.profile || {},
  savedSchemes: user.savedSchemes || [],
  ...(includeToken ? { token: generateToken(String(user._id)) } : {}),
});

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    if (mongoose.connection.readyState !== 1) {
      const userExists = demoUsers.find((user) => user.email === email);
      if (userExists) {
        res.status(400).json({ message: 'User already exists' });
        return;
      }

      const user = {
        id: `${Date.now()}`,
        name,
        email,
        passwordHash,
        role: 'user' as const,
        profile: {},
        savedSchemes: [],
      };
      demoUsers.push(user);
      res.status(201).json({
        id: user.id,
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile: user.profile,
        savedSchemes: user.savedSchemes,
        token: generateToken(user.id),
      });
      return;
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }

    const user = await User.create({
      name,
      email,
      passwordHash
    });

    if (user) {
      res.status(201).json(serializeUser(user));
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (mongoose.connection.readyState !== 1) {
      const user = demoUsers.find((item) => item.email === email);
      if (user && (await bcrypt.compare(password, user.passwordHash))) {
        res.json({
          id: user.id,
          _id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          profile: user.profile,
          savedSchemes: user.savedSchemes,
          token: generateToken(user.id),
        });
      } else {
        res.status(401).json({ message: 'Invalid email or password' });
      }
      return;
    }

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.passwordHash))) {
      res.json(serializeUser(user));
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

export const getUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    if (mongoose.connection.readyState !== 1) {
      const demoUser = findDemoUserById(String(req.user?._id));
      if (!demoUser) {
        res.status(404).json({ message: 'User profile not found' });
        return;
      }

      res.json({
        id: demoUser.id,
        _id: demoUser.id,
        name: demoUser.name,
        email: demoUser.email,
        role: demoUser.role,
        profile: demoUser.profile,
        savedSchemes: demoUser.savedSchemes,
      });
      return;
    }

    const user = await User.findById(req.user._id).select('-passwordHash');
    if (!user) {
      res.status(404).json({ message: 'User profile not found' });
      return;
    }

    res.json(serializeUser(user, false));
  } catch (error) {
    res.status(500).json({ message: 'Server Error while loading profile' });
  }
};

export const updateUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const { profile } = req.body;
    if (!profile || typeof profile !== 'object') {
      res.status(400).json({ message: 'Profile data is required' });
      return;
    }

    if (mongoose.connection.readyState !== 1) {
      const demoUser = findDemoUserById(String(req.user?._id));
      if (!demoUser) {
        res.status(404).json({ message: 'User profile not found' });
        return;
      }

      demoUser.profile = {
        ...demoUser.profile,
        ...profile,
      };

      res.json({
        id: demoUser.id,
        _id: demoUser.id,
        name: demoUser.name,
        email: demoUser.email,
        role: demoUser.role,
        profile: demoUser.profile,
        savedSchemes: demoUser.savedSchemes,
        message: 'Profile updated successfully',
      });
      return;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { profile } },
      { new: true, runValidators: true }
    ).select('-passwordHash');

    if (!user) {
      res.status(404).json({ message: 'User profile not found' });
      return;
    }

    res.json({
      ...serializeUser(user, false),
      message: 'Profile updated successfully',
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error while updating profile' });
  }
};
