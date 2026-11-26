import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import EmployeeList from './pages/EmployeeList.jsx'
import AddEmployee from './pages/AddEmployee.jsx'
import EditEmployee from './pages/EditEmployee.jsx'
import EmployeeDetails from './pages/EmployeeDetails.jsx'

// App.jsx wires up which PAGE component shows for which URL path.
// This is the "React Router" - it's what lets us have separate views
// (list / add / edit / details) without reloading the whole page.
function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-5xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<AddEmployee />} />
          <Route path="/edit/:id" element={<EditEmployee />} />
          <Route path="/employee/:id" element={<EmployeeDetails />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
