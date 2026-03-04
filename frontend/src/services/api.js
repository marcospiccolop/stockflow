import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/v1` : '/api/v1',
})

// ── Dashboard ─────────────────────────────────────────────
export const getDashboard = () => api.get('/dashboard').then(r => r.data)

// ── Categories ────────────────────────────────────────────
export const getCategories = () => api.get('/categories').then(r => r.data)
export const createCategory = (data) => api.post('/categories', data).then(r => r.data)
export const deleteCategory = (id) => api.delete(`/categories/${id}`)

// ── Products ──────────────────────────────────────────────
export const getProducts = (params) => api.get('/products', { params }).then(r => r.data)
export const getProduct = (id) => api.get(`/products/${id}`).then(r => r.data)
export const getLowStock = () => api.get('/products/low-stock').then(r => r.data)
export const createProduct = (data) => api.post('/products', data).then(r => r.data)
export const updateProduct = (id, data) => api.patch(`/products/${id}`, data).then(r => r.data)
export const deleteProduct = (id) => api.delete(`/products/${id}`)

// ── Movements ─────────────────────────────────────────────
export const getMovements = (params) => api.get('/movements', { params }).then(r => r.data)
export const createMovement = (data) => api.post('/movements', data).then(r => r.data)

export default api
