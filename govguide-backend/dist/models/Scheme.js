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
exports.Scheme = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const isValidHttpUrl = (value) => {
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    }
    catch {
        return false;
    }
};
const schemeSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    department: { type: String, required: true },
    category: { type: String, required: true },
    state: { type: String, required: true, default: 'Gujarat' },
    eligibilityCriteria: {
        minAge: { type: Number },
        maxAge: { type: Number },
        minIncome: { type: Number },
        maxIncome: { type: Number },
        districts: [{ type: String }],
        occupations: [{ type: String }],
        gender: { type: String },
        caste: [{ type: String }],
        minorityRequired: { type: Boolean, default: false },
        bplRequired: { type: Boolean, default: false },
        studentRequired: { type: Boolean, default: false },
        farmerRequired: { type: Boolean, default: false },
        widowRequired: { type: Boolean, default: false },
        seniorCitizenRequired: { type: Boolean, default: false },
        businessOwnerRequired: { type: Boolean, default: false },
        disabilityRequired: { type: Boolean, default: false },
        interests: [{ type: String }]
    },
    benefits: [{ type: String }],
    requiredDocuments: [{ type: String }],
    applicationProcess: { type: String },
    officialLink: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: isValidHttpUrl,
            message: 'Official scheme link must be a valid http or https URL'
        }
    },
    linkType: { type: String, enum: ['application', 'official'], default: 'official' },
    deadline: { type: Date },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });
schemeSchema.index({
    name: 'text',
    title: 'text',
    description: 'text',
    category: 'text',
    department: 'text',
    benefits: 'text',
    requiredDocuments: 'text',
    applicationProcess: 'text',
});
schemeSchema.index({ status: 1, category: 1, department: 1, deadline: 1, lastUpdated: -1 });
schemeSchema.index({ 'eligibilityCriteria.gender': 1, 'eligibilityCriteria.maxIncome': 1 });
exports.Scheme = mongoose_1.default.model('Scheme', schemeSchema);
