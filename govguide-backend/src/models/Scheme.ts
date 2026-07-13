import mongoose, { Document, Schema } from 'mongoose';

export interface IScheme extends Document {
  name: string;
  title: string;
  description: string;
  department: string;
  category: string;
  state: string;
  eligibilityCriteria: {
    minAge?: number;
    maxAge?: number;
    maxIncome?: number;
    minIncome?: number;
    districts?: string[];
    occupations?: string[];
    gender?: string;
    caste?: string[];
    minorityRequired?: boolean;
    bplRequired?: boolean;
    studentRequired?: boolean;
    farmerRequired?: boolean;
    widowRequired?: boolean;
    seniorCitizenRequired?: boolean;
    businessOwnerRequired?: boolean;
    disabilityRequired?: boolean;
    interests?: string[];
  };
  benefits: string[];
  requiredDocuments: string[];
  applicationProcess: string;
  officialLink: string;
  linkType?: 'application' | 'official';
  deadline?: Date;
  status: 'active' | 'inactive';
  lastUpdated: Date;
  matchPercentage?: number;
  whyEligible?: string[];
  missingRequirements?: string[];
}

const isValidHttpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const schemeSchema = new Schema<IScheme>({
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

export const Scheme = mongoose.model<IScheme>('Scheme', schemeSchema);
