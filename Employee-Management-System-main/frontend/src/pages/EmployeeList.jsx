import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getAllEmployees,
  deleteEmployee,
  searchEmployees,
  getEmployeesByDepartment,
} from '../services/employeeService.js'

/**
 * DATA FLOW FOR THIS PAGE (on load):
 * EmployeeList mounts
 *   -> useEffect runs
 *   -> calls getAllEmployees() from employeeService.js
 *   -> Axios sends: GET http://localhost:8080/api/employees
 *   -> Spring Boot: EmployeeController.getAllEmployees()
 *      -> EmployeeService.getAllEmployees()
 *      -> EmployeeRepository.findAll()
 *      -> Hibernate -> "SELECT * FROM employees" -> MySQL
 *   -> Controller returns List<EmployeeDTO> as JSON
 *   -> Axios resolves the promise with response.data (the JSON array)
 *   -> setEmployees(response.data) stores it in React state
 *   -> React re-renders the table with the employee rows
 */
function EmployeeList() {
  const [employees, setEmployees] = useState([])
  const [keyword, setKeyword] = useState('')
  const [department, setDepartment] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await getAllEmployees()
      setEmployees(response.data)
    } catch (err) {
      // Backend unavailable / network error / 500, etc.
      setError('Could not load employees. Is the backend running on port 8080?')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee? This cannot be undone.')) return
    try {
      // DELETE http://localhost:8080/api/employees/{id}
      await deleteEmployee(id)
      setEmployees((prev) => prev.filter((emp) => emp.id !== id))
    } catch (err) {
      setError('Failed to delete employee. It may have already been removed.')
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!keyword.trim()) {
      fetchEmployees()
      return
    }
    try {
      const response = await searchEmployees(keyword.trim())
      setEmployees(response.data)
    } catch (err) {
      setError('Search failed.')
    }
  }

  const handleFilter = async (e) => {
    const dept = e.target.value
    setDepartment(dept)
    if (!dept) {
      fetchEmployees()
      return
    }
    try {
      const response = await getEmployeesByDepartment(dept)
      setEmployees(response.data)
    } catch (err) {
      setError('Filter failed.')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Employees</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="border rounded px-3 py-2 flex-1"
          />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Search
          </button>
        </form>

        <select
          value={department}
          onChange={handleFilter}
          className="border rounded px-3 py-2"
        >
          <option value="">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

      {loading ? (
        <p>Loading employees...</p>
      ) : employees.length === 0 ? (
        <p className="text-gray-500">No employees found.</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-200 text-left">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Department</th>
                <th className="p-3">Designation</th>
                <th className="p-3">Salary</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{emp.id}</td>
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.email}</td>
                  <td className="p-3">{emp.phone}</td>
                  <td className="p-3">{emp.department}</td>
                  <td className="p-3">{emp.designation}</td>
                  <td className="p-3">₹{emp.salary}</td>
                  <td className="p-3 space-x-2 whitespace-nowrap">
                    <button
                      onClick={() => navigate(`/employee/${emp.id}`)}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </button>
                    <button
                      onClick={() => navigate(`/edit/${emp.id}`)}
                      className="text-yellow-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default EmployeeList
