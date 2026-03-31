/**
 * api.js — Axios service for communicating with the FastAPI backend
 */
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

/** Health check */
export const checkHealth = () => api.get('/health')

/** Get list of all antibiotics */
export const getAntibiotics = () => api.get('/antibiotics')

/**
 * Predict antibiotic resistance
 * @param {Object} formData - patient details
 */
export const predictResistance = (formData) => api.post('/predict', formData)

export default api
