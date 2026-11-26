import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getEmployeeById, updateEmployee } from '../services/employeeService.js'

/**
 * DATA FLOW:
 * Page loads -> useEffect -> GET /api/employees/{id} -> pre-fills the form
 * with the employee's current data (via EmployeeController.getEmployeeById
 * -> EmployeeService -> EmployeeRepository.findById -> Hibernate SELECT).
 *
 * On submit -> PUT /api/employees/{id} with the edited JSON body
 * -> EmployeeController.updateEmployee -> EmployeeService.updateEmployee
 * -> Hibernate UPDATE -> MySQL -> updated EmployeeDTO returned as JSON
 * -> React navigates back to the list, which will now show the new values.
 */
function EditEmployee() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await getEmployeeById(id)
        setForm(response.data)
      } catch (err) {
        setServerError('Employee not found.')
      } finally {
        setLoading(false)
      }
    }
    fetchEmployee()
  }, [id])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    if (!form.salary || Number(form.salary) <= 0) errs.salary = 'Salary must be greater than 0'
    if (!form.department.trim()) errs.department = 'Department is required'
    if (!form.designation.trim()) errs.designation = 'Designation is required'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    try {
      setServerError('')
      await updateEmployee(id, { ...form, salary: Number(form.salary) })
      navigate('/')
    } catch (err) {
      if (err.response?.status === 404) {
        setServerError('This employee no longer exists.')
      } else if (err.response?.status === 400) {
        setServerError(err.response.data.message || 'Invalid data.')
      } else {
        setServerError('Could not reach the backend. Please try again.')
      }
    }
  }

  if (loading) return <p>Loading...</p>
  if (serverError && !form) return <div className="bg-red-100 text-red-700 p-3 rounded">{serverError}</div>

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Employee</h1>

      {serverError && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{serverError}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
        <Field label="Email" name="email" value={form.email} onChange={handleChange} error={errors.email} />
        <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} />
        <Field label="Salary" name="salary" type="number" value={form.salary} onChange={handleChange} error={errors.salary} />
        <Field label="Department" name="department" value={form.department} onChange={handleChange} error={errors.department} />
        <Field label="Designation" name="designation" value={form.designation} onChange={handleChange} error={errors.designation} />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
          Update Employee
        </button>
      </form>
    </div>
  )
}

function Field({ label, name, value, onChange, error, type = 'text' }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={`border rounded px-3 py-2 w-full ${error ? 'border-red-500' : ''}`}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  )
}

export default EditEmployee
