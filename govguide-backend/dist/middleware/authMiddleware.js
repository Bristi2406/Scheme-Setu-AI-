"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.optionalProtect = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = require("../models/User");
const mongoose_1 = __importDefault(require("mongoose"));
const demoUsers_1 = require("../data/demoUsers");
const protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            if (!token) {
                res.status(401).json({ message: 'Not authorized, no token' });
                return;
            }
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'secret');
            if (mongoose_1.default.connection.readyState !== 1) {
                const demoUser = (0, demoUsers_1.findDemoUserById)(String(decoded.id));
                req.user = {
                    _id: decoded.id,
                    name: demoUser?.name || 'Demo User',
                    email: demoUser?.email || 'demo@govguide.local',
                    role: demoUser?.role || 'user',
                    profile: demoUser?.profile || {},
                    savedSchemes: demoUser?.savedSchemes || [],
                };
                next();
                return;
            }
            const user = await User_1.User.findById(decoded.id).select('-passwordHash');
            if (user) {
                req.user = user;
                next();
            }
            else {
                res.status(401).json({ message: 'Not authorized, user not found' });
            }
        }
        catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};
exports.protect = protect;
const optionalProtect = async (req, _res, next) => {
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
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || 'secret');
        if (mongoose_1.default.connection.readyState !== 1) {
            const demoUser = (0, demoUsers_1.findDemoUserById)(String(decoded.id));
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
                };
            }
            next();
            return;
        }
        const user = await User_1.User.findById(decoded.id).select('-passwordHash');
        if (user)
            req.user = user;
    }
    catch {
        // Public endpoints should keep working even when an optional token is stale.
    }
    next();
};
exports.optionalProtect = optionalProtect;
