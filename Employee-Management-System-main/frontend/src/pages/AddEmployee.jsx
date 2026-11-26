import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createEmployee } from '../services/employeeService.js'

const emptyForm = { name: '', email: '', phone: '', salary: '', department: '', designation: '' }

/**
 * DATA FLOW WHEN THE FORM IS SUBMITTED:
 * User fills the form -> clicks "Save"
 *   -> handleSubmit runs, does basic client-side validation
 *   -> calls createEmployee(formData) from employeeService.js
 *   -> Axios sends: POST http://localhost:8080/api/employees
 *      Body (JSON): { name, email, phone, salary, department, designation }
 *   -> Spring Boot: EmployeeController.createEmployee()
 *      -> @Valid checks the DTO (e.g. rejects blank name / bad email) -> 400 if invalid
 *      -> EmployeeService.createEmployee()
 *         -> checks for duplicate email -> 400 if it already exists
 *         -> EmployeeRepository.save(employee)
 *         -> Hibernate -> "INSERT INTO employees (...) VALUES (...)" -> MySQL
 *   -> Controller returns the created EmployeeDTO with status 201 Created
 *   -> React receives the JSON, shows success, and navigates back to the list
 */
function AddEmployee() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Email is invalid'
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
      await createEmployee({ ...form, salary: Number(form.salary) })
      navigate('/')
    } catch (err) {
      if (err.response?.status === 400) {
        // Duplicate email or backend-side validation failure
        setServerError(err.response.data.message || 'Invalid data. Please check the form.')
      } else {
        setServerError('Could not reach the backend. Please try again.')
      }
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Add Employee</h1>

      {serverError && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{serverError}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
        <Field label="Email" name="email" value={form.email} onChange={handleChange} error={errors.email} />
        <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} />
        <Field label="Salary" name="salary" type="number" value={form.salary} onChange={handleChange} error={errors.salary} />
        <Field label="Department" name="department" value={form.department} onChange={handleChange} error={errors.department} />
        <Field label="Designation" name="designation" value={form.designation} onChange={handleChange} error={errors.designation} />

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
          Save Employee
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

export default AddEmployee
