"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const userSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    profile: {
        age: { type: Number },
        gender: { type: String, enum: ['male', 'female', 'other'] },
        income: { type: Number },
        occupation: { type: String },
        education: { type: String },
        caste: { type: String },
        minority: { type: Boolean, default: false },
        bplStatus: { type: Boolean, default: false },
        state: { type: String },
        district: { type: String },
        isStudent: { type: Boolean, default: false },
        isFarmer: { type: Boolean, default: false },
        isWidow: { type: Boolean, default: false },
        isSeniorCitizen: { type: Boolean, default: false },
        isBusinessOwner: { type: Boolean, default: false },
        hasDisability: { type: Boolean, default: false },
        startupInterest: { type: Boolean, default: false },
        loanInterest: { type: Boolean, default: false },
        scholarshipInterest: { type: Boolean, default: false },
        housingInterest: { type: Boolean, default: false },
        healthcareInterest: { type: Boolean, default: false },
        pensionInterest: { type: Boolean, default: false }
    },
    savedSchemes: [{ type: mongoose_1.Schema.Types.ObjectId, ref: 'Scheme' }],
    searchHistory: [{
            query: { type: String, trim: true },
            category: { type: String, trim: true },
            district: { type: String, trim: true },
            department: { type: String, trim: true },
            searchedAt: { type: Date, default: Date.now }
        }],
    recentlyViewedSchemes: [{
            scheme: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Scheme' },
            viewedAt: { type: Date, default: Date.now }
        }]
}, { timestamps: true });
userSchema.index({ savedSchemes: 1 });
exports.User = mongoose_1.default.model('User', userSchema);
