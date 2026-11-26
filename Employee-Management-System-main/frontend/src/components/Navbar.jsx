import { Link } from 'react-router-dom'

// Simple top navigation bar shown on every page.
function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-xl font-bold">Employee Management System</Link>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">Employees</Link>
          <Link to="/add" className="bg-white text-blue-700 px-3 py-1 rounded font-semibold hover:bg-blue-50">
            + Add Employee
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
