import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

// This is the true entry point of the React app. It finds the <div id="root">
// in index.html and mounts our whole component tree inside it.
// BrowserRouter enables client-side page navigation (EmployeeList, AddEmployee, etc.)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
