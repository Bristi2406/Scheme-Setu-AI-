import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: 'user' | 'admin';
  profile: {
    age?: number;
    gender?: 'male' | 'female' | 'other';
    income?: number;
    occupation?: string;
    education?: string;
    caste?: string;
    minority?: boolean;
    bplStatus?: boolean;
    state?: string;
    district?: string;
    isStudent?: boolean;
    isFarmer?: boolean;
    isWidow?: boolean;
    isSeniorCitizen?: boolean;
    isBusinessOwner?: boolean;
    hasDisability?: boolean;
    startupInterest?: boolean;
    loanInterest?: boolean;
    scholarshipInterest?: boolean;
    housingInterest?: boolean;
    healthcareInterest?: boolean;
    pensionInterest?: boolean;
  };
  savedSchemes: mongoose.Types.ObjectId[];
  searchHistory: {
    query: string;
    category?: string;
    district?: string;
    department?: string;
    searchedAt: Date;
  }[];
  recentlyViewedSchemes: {
    scheme: mongoose.Types.ObjectId;
    viewedAt: Date;
  }[];
}

const userSchema = new Schema<IUser>({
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
  savedSchemes: [{ type: Schema.Types.ObjectId, ref: 'Scheme' }],
  searchHistory: [{
    query: { type: String, trim: true },
    category: { type: String, trim: true },
    district: { type: String, trim: true },
    department: { type: String, trim: true },
    searchedAt: { type: Date, default: Date.now }
  }],
  recentlyViewedSchemes: [{
    scheme: { type: Schema.Types.ObjectId, ref: 'Scheme' },
    viewedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

userSchema.index({ savedSchemes: 1 });

export const User = mongoose.model<IUser>('User', userSchema);
