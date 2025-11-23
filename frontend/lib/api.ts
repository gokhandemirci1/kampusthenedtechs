/**
 * API Configuration
 * Centralized API client configuration
 */
import axios from 'axios'

// Get API URL from environment variable or use default
const getApiUrl = () => {
  // Client-side: use window location or env variable
  if (typeof window !== 'undefined') {
    // Check if we have a custom API URL
    const apiUrl = process.env.NEXT_PUBLIC_API_URL
    if (apiUrl) {
      return apiUrl
    }
    // Default to localhost for development
    return 'http://localhost:8000'
  }
  // Server-side: use env variable or default
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
}

// Create axios instance with default config
export const apiClient = axios.create({
  baseURL: getApiUrl(),
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors
    if (error.code === 'ECONNABORTED' || error.message === 'Network Error') {
      error.message = 'Bağlantı hatası. Lütfen backend sunucusunun çalıştığından emin olun.'
    } else if (error.response) {
      // Server responded with error
      const status = error.response.status
      if (status === 500) {
        error.message = 'Sunucu hatası. Lütfen daha sonra tekrar deneyin.'
      } else if (status === 404) {
        error.message = 'İstek bulunamadı. API URL\'ini kontrol edin.'
      }
    } else if (error.request) {
      // Request made but no response
      error.message = 'Sunucuya bağlanılamıyor. Backend çalışıyor mu?'
    }
    return Promise.reject(error)
  }
)

export default apiClient

