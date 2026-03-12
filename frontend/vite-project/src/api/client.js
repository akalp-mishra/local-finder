const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// Helper function to make API calls
const apiCall = async (endpoint, method = 'GET', data = null, token = null) => {
  const headers = {
    'Content-Type': 'application/json',
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const options = {
    method,
    headers,
  }

  if (data) {
    options.body = JSON.stringify(data)
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options)
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'API request failed')
    }

    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Auth endpoints
export const authAPI = {
  signup: (email, password, name, role, phone) =>
    apiCall('/signup', 'POST', { email, password, name, role, phone }),
  
  login: (email, password) =>
    apiCall('/login', 'POST', { email, password }),
}

// Search endpoints
export const searchAPI = {
  searchProducts: (product, latitude, longitude, radius = 3) =>
    apiCall('/api/search', 'POST', { product, latitude, longitude, radius }),
  
  getNearbyStores: (latitude, longitude, radius = 3) =>
    apiCall(`/api/stores?latitude=${latitude}&longitude=${longitude}&radius=${radius}`, 'GET', null),
}

// Store endpoints
export const storesAPI = {
  registerStore: (storeData, token) =>
    apiCall('/shops', 'POST', storeData, token),
  
  getStoreDetails: (storeId, token) =>
    apiCall(`/api/stores/${storeId}`, 'GET', null, token),
  
  updateStore: (storeId, data, token) =>
    apiCall(`/api/stores/${storeId}`, 'PUT', data, token),
}

// Inquiry endpoints
export const inquiriesAPI = {
  getInquiries: (storeId, token) =>
    apiCall(`/api/inquiries?store=${storeId}`, 'GET', null, token),
  
  respondToInquiry: (inquiryId, response, token) =>
    apiCall(`/api/inquiries/${inquiryId}/respond`, 'POST', { response }, token),
  
  getInquiryHistory: (storeId, token) =>
    apiCall(`/api/inquiries/history?store=${storeId}`, 'GET', null, token),
}

// Dashboard endpoints
export const dashboardAPI = {
  getCustomerDashboard: (token) =>
    apiCall('/api/dashboard/customer', 'GET', null, token),
  
  getRetailerDashboard: (token) =>
    apiCall('/api/dashboard/retailer', 'GET', null, token),
}

// Verification endpoints
export const verifyAPI = {
  analyzeProduct: (data, token) =>
    apiCall('/api/verify-product', 'POST', data, token),
}

// Profile endpoints
export const profileAPI = {
  getProfile: (token) =>
    apiCall('/profile', 'GET', null, token),
  
  updateProfile: (data, token) =>
    apiCall('/api/profile', 'PUT', data, token),
}
