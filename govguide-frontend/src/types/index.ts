export interface User {
  id: string
  name: string
  email: string
  role?: 'user' | 'admin'
  profile?: UserProfile
  savedSchemes?: string[]
  searchHistory?: SearchHistoryItem[]
  recentlyViewedSchemes?: unknown[]
}

export interface AuthUser extends User {
  _id?: string
  token: string
}

export interface UserProfile {
  age?: number
  gender?: 'male' | 'female' | 'other'
  income?: number
  occupation?: string
  education?: string
  caste?: string
  minority?: boolean
  bplStatus?: boolean
  state?: string
  district?: string
  isStudent?: boolean
  isFarmer?: boolean
  isWidow?: boolean
  isSeniorCitizen?: boolean
  isBusinessOwner?: boolean
  hasDisability?: boolean
  startupInterest?: boolean
  loanInterest?: boolean
  scholarshipInterest?: boolean
  housingInterest?: boolean
  healthcareInterest?: boolean
  pensionInterest?: boolean
}

export interface Scheme {
  _id?: string
  id?: string
  title?: string
  name?: string
  description?: string
  department: string
  state?: string
  level?: 'state' | 'central'
  category: string
  summary?: string
  benefit?: string
  benefits?: string[]
  requiredDocuments?: string[]
  applicationProcess?: string
  officialLink?: string
  linkType?: 'application' | 'official'
  deadline?: string
  status?: 'active' | 'inactive'
  lastUpdated?: string
  matchPercent?: number
  matchPercentage?: number
  whyEligible?: string[]
  missingRequirements?: string[]
  eligibilityCriteria?: {
    minAge?: number
    maxAge?: number
    minIncome?: number
    maxIncome?: number
    districts?: string[]
    occupations?: string[]
    gender?: string
    caste?: string[]
    minorityRequired?: boolean
    bplRequired?: boolean
    studentRequired?: boolean
    farmerRequired?: boolean
    widowRequired?: boolean
    seniorCitizenRequired?: boolean
    businessOwnerRequired?: boolean
    disabilityRequired?: boolean
    interests?: string[]
  }
}

export interface SearchHistoryItem {
  query: string
  category?: string
  district?: string
  department?: string
  searchedAt: string
}

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
  hasPrevious: boolean
  hasNext: boolean
}

export interface SchemeSearchResponse {
  schemes: Scheme[]
  pagination: Pagination
  searchHistory?: SearchHistoryItem[]
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}
