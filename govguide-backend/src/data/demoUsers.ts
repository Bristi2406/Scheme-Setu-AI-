import mongoose from 'mongoose';

export interface DemoUser {
  id: string;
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
  searchHistory?: {
    query: string;
    category?: string;
    district?: string;
    department?: string;
    searchedAt: Date;
  }[];
  recentlyViewedSchemes?: {
    scheme: mongoose.Types.ObjectId;
    viewedAt: Date;
  }[];
}

export const demoUsers: DemoUser[] = [];

export const findDemoUserById = (id: string) => demoUsers.find((user) => user.id === id);
