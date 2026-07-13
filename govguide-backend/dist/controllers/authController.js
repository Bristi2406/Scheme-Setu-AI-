"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserProfile = exports.getUserProfile = exports.loginUser = exports.registerUser = void 0;
const User_1 = require("../models/User");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const mongoose_1 = __importDefault(require("mongoose"));
const demoUsers_1 = require("../data/demoUsers");
const generateToken = (id) => {
    return jsonwebtoken_1.default.sign({ id }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '30d',
    });
};
const serializeUser = (user, includeToken = true) => ({
    id: String(user._id),
    _id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    profile: user.profile || {},
    savedSchemes: user.savedSchemes || [],
    ...(includeToken ? { token: generateToken(String(user._id)) } : {}),
});
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        if (mongoose_1.default.connection.readyState !== 1) {
            const userExists = demoUsers_1.demoUsers.find((user) => user.email === email);
            if (userExists) {
                res.status(400).json({ message: 'User already exists' });
                return;
            }
            const user = {
                id: `${Date.now()}`,
                name,
                email,
                passwordHash,
                role: 'user',
                profile: {},
                savedSchemes: [],
            };
            demoUsers_1.demoUsers.push(user);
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
        const userExists = await User_1.User.findOne({ email });
        if (userExists) {
            res.status(400).json({ message: 'User already exists' });
            return;
        }
        const user = await User_1.User.create({
            name,
            email,
            passwordHash
        });
        if (user) {
            res.status(201).json(serializeUser(user));
        }
        else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.registerUser = registerUser;
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (mongoose_1.default.connection.readyState !== 1) {
            const user = demoUsers_1.demoUsers.find((item) => item.email === email);
            if (user && (await bcryptjs_1.default.compare(password, user.passwordHash))) {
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
            }
            else {
                res.status(401).json({ message: 'Invalid email or password' });
            }
            return;
        }
        const user = await User_1.User.findOne({ email });
        if (user && (await bcryptjs_1.default.compare(password, user.passwordHash))) {
            res.json(serializeUser(user));
        }
        else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
exports.loginUser = loginUser;
const getUserProfile = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ message: 'Not authorized' });
            return;
        }
        if (mongoose_1.default.connection.readyState !== 1) {
            const demoUser = (0, demoUsers_1.findDemoUserById)(String(req.user?._id));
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
        const user = await User_1.User.findById(req.user._id).select('-passwordHash');
        if (!user) {
            res.status(404).json({ message: 'User profile not found' });
            return;
        }
        res.json(serializeUser(user, false));
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error while loading profile' });
    }
};
exports.getUserProfile = getUserProfile;
const updateUserProfile = async (req, res) => {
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
        if (mongoose_1.default.connection.readyState !== 1) {
            const demoUser = (0, demoUsers_1.findDemoUserById)(String(req.user?._id));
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
        const user = await User_1.User.findByIdAndUpdate(req.user._id, { $set: { profile } }, { new: true, runValidators: true }).select('-passwordHash');
        if (!user) {
            res.status(404).json({ message: 'User profile not found' });
            return;
        }
        res.json({
            ...serializeUser(user, false),
            message: 'Profile updated successfully',
        });
    }
    catch (error) {
        res.status(500).json({ message: 'Server Error while updating profile' });
    }
};
exports.updateUserProfile = updateUserProfile;
