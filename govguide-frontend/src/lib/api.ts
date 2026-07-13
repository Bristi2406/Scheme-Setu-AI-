import axios, { AxiosError } from 'axios'
import type { AuthUser, Scheme, SchemeSearchResponse, User, UserProfile } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
const TOKEN_KEY = 'Scheme Setu_auth_token'
const USER_KEY = 'Scheme Setu_auth_user'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.'

    return Promise.reject(new Error(message))
  },
)

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function saveToken(token?: string) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  }
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export async function loginRequest(email: string, password: string) {
  const { data } = await api.post<AuthUser>('/auth/login', { email, password })
  return data
}

export async function registerRequest(name: string, email: string, password: string) {
  const { data } = await api.post<AuthUser>('/auth/register', { name, email, password })
  return data
}

export async function getProfileRequest() {
  const { data } = await api.get<User>('/auth/profile')
  return data
}

export async function updateProfileRequest(profile: UserProfile) {
  const { data } = await api.put<User>('/auth/profile', { profile })
  return data
}

export interface SchemeFilters {
  query?: string
  category?: string
  income?: number
  minIncome?: number
  maxIncome?: number
  district?: string
  department?: string
  occupation?: string
  education?: string
  gender?: string
  student?: boolean
  farmer?: boolean
  widow?: boolean
  seniorCitizen?: boolean
  businessOwner?: boolean
  minority?: boolean
  disability?: boolean
  bplStatus?: boolean
  sort?: 'match' | 'updated' | 'deadline' | 'alphabetical'
  page?: number
  limit?: number
}

export async function getSchemes(filters?: SchemeFilters) {
  const { data } = await api.get<Scheme[]>('/schemes', { params: filters })
  return data
}

export async function searchSchemes(filters?: SchemeFilters) {
  const { data } = await api.get<SchemeSearchResponse>('/schemes/search', { params: filters })
  return data
}

export async function getRecommendedSchemes() {
  const { data } = await api.get<Scheme[]>('/schemes/recommended')
  return data
}

export async function getSchemeById(id: string) {
  const { data } = await api.get<Scheme>(`/schemes/${id}`)
  return data
}

export async function getSavedSchemes() {
  const { data } = await api.get<Scheme[]>('/schemes/saved')
  return data
}

export async function saveSchemeRequest(id: string) {
  const { data } = await api.post<{ message: string; scheme: Scheme }>(`/schemes/save/${id}`)
  return data
}

export async function removeSavedSchemeRequest(id: string) {
  const { data } = await api.delete<{ message: string }>(`/schemes/save/${id}`)
  return data
}

export async function getRecentlyViewedSchemes() {
  const { data } = await api.get<Scheme[]>('/schemes/recently-viewed')
  return data
}
