import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getEmployeeById } from '../services/employeeService.js'

/**
 * DATA FLOW:
 * Page loads -> GET /api/employees/{id}
 *   -> EmployeeController.getEmployeeById -> EmployeeService -> Repository
 *      .findById(id) -> Hibernate SELECT ... WHERE id = ?
 *   -> if found: 200 OK + EmployeeDTO JSON -> React shows the details card
 *   -> if not found: ResourceNotFoundException -> GlobalExceptionHandler
 *      -> 404 Not Found + JSON error body -> React shows "Employee not found"
 */
function EmployeeDetails() {
  const { id } = useParams()
  const [employee, setEmployee] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await getEmployeeById(id)
        setEmployee(response.data)
      } catch (err) {
        setError(err.response?.status === 404
          ? 'Employee not found.'
          : 'Could not load employee details.')
      } finally {
        setLoading(false)
      }
    }
    fetchEmployee()
  }, [id])

  if (loading) return <p>Loading...</p>
  if (error) return <div className="bg-red-100 text-red-700 p-3 rounded">{error}</div>

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Employee Details</h1>
      <dl className="space-y-2">
        <Row label="ID" value={employee.id} />
        <Row label="Name" value={employee.name} />
        <Row label="Email" value={employee.email} />
        <Row label="Phone" value={employee.phone} />
        <Row label="Department" value={employee.department} />
        <Row label="Designation" value={employee.designation} />
        <Row label="Salary" value={`₹${employee.salary}`} />
      </dl>
      <Link to="/" className="inline-block mt-6 text-blue-600 hover:underline">
        ← Back to list
      </Link>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between border-b py-2">
      <dt className="font-medium text-gray-600">{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default EmployeeDetails
