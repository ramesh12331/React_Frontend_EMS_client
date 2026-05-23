// Import React library
import React from 'react'

// Import Toaster component for showing notifications/toast messages
import { Toaster } from 'react-hot-toast'

// Import routing components from react-router-dom
import { Navigate, Route, Routes } from 'react-router-dom'

// Import page components
import LoginLanding from './pages/LoginLanding'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import Employees from './pages/Employees'
import Attendence from './pages/Attendence'
import Leave from './pages/Leave'
import Payslips from './pages/Payslips'
import Settings from './pages/Settings'
import PrintPaySlip from './pages/PrintPaySlip'

// Import reusable LoginForm component
import LoginForm from './components/LoginForm';

// Main App component
const App = () => {
  return (
    <>
    
      {/* Toaster component displays popup notifications */}
      <Toaster/>

      {/* Routes component contains all application routes */}
      <Routes>

        {/* Login landing page route */}
        <Route path='/login' element={<LoginLanding/>} />

        {/* Admin login page route */}
        <Route 
          path='/login/admin' 
          element={
            <LoginForm 
              role='admin' 
              title='Admin Portal'
              subtitle='Sign in to manage the organization'
            />
          } 
        />

        {/* Employee login page route */}
        <Route 
          path='/login/employee' 
          element={
            <LoginForm 
              role='employee' 
              title='Employee Portal'
              subtitle='Sign in to access your account'
            />
          } 
        />

        {/* Layout route acts as a wrapper for protected/main pages */}
        <Route element={<Layout/>}>

          {/* Dashboard page */}
          <Route path='/dashboard' element={<Dashboard/>} />

          {/* Employees management page */}
          <Route path='/employees' element={<Employees/>} />

          {/* Attendance page */}
          <Route path='/attendance' element={<Attendence/>} />

          {/* Leave management page */}
          <Route path='/leave' element={<Leave/>} />

          {/* Payslips page */}
          <Route path='/payslips' element={<Payslips/>} />

          {/* Settings page */}
          <Route path='/settings' element={<Settings/>} />

        </Route>

        {/* Dynamic route for printing payslips using ID */}
        <Route 
          path='/print/payslips/:id' 
          element={<PrintPaySlip/>} 
        />

        {/* 
          Wildcard route:
          If user enters an invalid URL,
          redirect them to the dashboard page.
        */}
        <Route 
          path='*' 
          element={<Navigate to='/dashboard' replace/>} 
        />

      </Routes>
    </>
  )
}

// Export App component so it can be used in main.jsx
export default App


/*
==================================================
FINAL SUMMARY
==================================================

1. Toaster
   - Displays popup notifications/messages.

2. Routes
   - Contains all navigation paths of the application.

3. Login Routes
   - /login             → Login landing page
   - /login/admin       → Admin login page
   - /login/employee    → Employee login page

4. Layout Route
   - Acts as a common wrapper for main pages.
   - Usually contains navbar, sidebar, footer, etc.

5. Main Application Pages
   - Dashboard
   - Employees
   - Attendance
   - Leave
   - Payslips
   - Settings

6. Dynamic Route
   - /print/payslips/:id
   - :id is a URL parameter used to print a specific payslip.

7. Navigate Component
   - Redirects invalid URLs to /dashboard.

==================================================
APPLICATION FLOW
==================================================

User Opens App
       ↓
Routes Check URL
       ↓
Matching Route Found
       ↓
Component Renders
       ↓
Page Displayed to User

==================================================
ROUTING STRUCTURE
==================================================

/login
/login/admin
/login/employee

/dashboard
/employees
/attendance
/leave
/payslips
/settings

/print/payslips/:id

==================================================
*/