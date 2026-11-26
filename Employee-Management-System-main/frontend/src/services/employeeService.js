import axios from 'axios'

/**
 * WHY A SEPARATE SERVICE FILE INSTEAD OF AXIOS CALLS INSIDE COMPONENTS?
 * Centralizing every HTTP call here means components never need to know
 * the base URL or HTTP details - they just call clean functions like
 * getAllEmployees() or createEmployee(data).
 */

const API_BASE_URL = 'http://localhost:8080/api/employees'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

// GET /api/employees
export const getAllEmployees = () => api.get('')

// GET /api/employees/{id}
export const getEmployeeById = (id) => api.get(`/${id}`)

// POST /api/employees
export const createEmployee = (employee) => api.post('', employee)

// PUT /api/employees/{id}
export const updateEmployee = (id, employee) => api.put(`/${id}`, employee)

// DELETE /api/employees/{id}
export const deleteEmployee = (id) => api.delete(`/${id}`)

// GET /api/employees/search?keyword=...
export const searchEmployees = (keyword) => api.get('/search', { params: { keyword } })

// GET /api/employees/department/{department}
export const getEmployeesByDepartment = (department) => api.get(`/department/${department}`)

export default api
