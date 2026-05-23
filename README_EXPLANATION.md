# Employee Management System

## 📌 Project Overview

The **Employee Management System** is a modern ReactJS-based web application designed to manage employees, attendance, leaves, payroll, and admin operations efficiently.

This project demonstrates real-world React concepts including:

* React Hooks
* Routing
* CRUD Operations
* Role-Based Authentication UI
* Dashboard Systems
* Modal Handling
* Dynamic Rendering
* Tailwind CSS Styling
* Component Architecture

The application supports both **Admin** and **Employee** interfaces with different functionalities.

---

# 🚀 Features

## 👨‍💼 Admin Features

* Manage Employees
* Generate Payslips
* View Attendance
* Approve Leaves
* Dashboard Analytics
* Manage Settings
* Role-Based UI

## 👨‍💻 Employee Features

* Login System
* Apply Leave
* View Attendance
* View Payslips
* Update Profile
* Change Password

---

# 🛠️ Tech Stack

## Frontend

* ReactJS
* React Router DOM
* Tailwind CSS
* Lucide React Icons
* date-fns

---

# 📚 ReactJS Topics Used

Each topic below includes:

* Definition
* Syntax
* Example
* Final Summary

## 1. React Fundamentals

### Topics Covered

* Functional Components
* JSX
* Props
* Component Reusability
* Conditional Rendering
* Lists Rendering using `map()`
* Event Handling

### Example

```jsx
{employees.map((emp)=>(
  <EmployeeCard key={emp.id}/>
))}
```

---

## 2. React Hooks

### useState

Used for managing component state.

### Examples

```jsx
const [loading, setLoading] = useState(true)
const [employees, setEmployees] = useState([])
const [showModal, setShowModal] = useState(false)
```

### Used In

* Employees
* Leave
* Payslips
* Settings
* Attendance
* LoginForm

---

### useEffect

Used for:

* Fetching data
* Running side effects
* Component lifecycle logic

### Example

```jsx
useEffect(()=>{
   fetchEmployees()
},[])
```

### Used In

* Dashboard
* Attendance
* Leave
* Payslips
* Settings
* PrintPaySlip

---

### useCallback

Used for function memoization.

### Example

```jsx
const fetchLeaves = useCallback(()=>{
   setLeaves(dummyLeaveData)
},[])
```

### Used In

* Employees
* Leave
* Attendance
* Payslips

---

## 3. React Router DOM

### Topics Used

* BrowserRouter
* Routes
* Route
* Link
* Navigate
* Outlet
* useParams

### Example

```jsx
<Route path='/dashboard' element={<Dashboard/>}/>
const {id} = useParams()
```

### Used In

* App.jsx
* Layout.jsx
* PrintPaySlip.jsx
* Login Pages

---

## 4. Conditional Rendering

### Examples

```jsx
if(loading) return <Loading/>
{isAdmin && <GeneratePayslipForm/>}
{showModal && <Modal/>}
```

Used throughout the project.

---

## 5. Forms Handling

### Topics Covered

* Controlled Inputs
* Form Submission
* Validation
* Input State Handling

### Example

```jsx
<input
 value={email}
 onChange={(e)=>setEmail(e.target.value)}
/>
```

### Used In

* LoginForm
* EmployeeForm
* ApplyLeaveModal
* GeneratePayslipForm
* ProfileForm

---

## 6. Props & Props Drilling

### Example

```jsx
<EmployeeCard
 employee={emp}
 onEdit={setEditEmployee}
/>
```

Used across the entire project.

---

## 7. Dynamic Rendering

### Example

```jsx
stats.map((s)=>(
  <div>{s.label}</div>
))
```

### Used In

* Dashboard Cards
* Leave Stats
* Employee Cards
* Tables

---

## 8. Modal Handling

### Topics Covered

* Popup Modals
* Overlay
* Close on Outside Click
* Conditional Rendering

### Used In

* ApplyLeaveModal
* ChangePasswordModal
* EmployeeForm Modal
* GeneratePayslipForm

---

## 9. Loading States

### Example

```jsx
if(loading) return <Loading/>
```

### Used In

* Dashboard
* Attendance
* Leave
* Payslips
* Settings
* PrintPaySlip

---

## 10. Table Rendering

### Topics Covered

* Dynamic Table Rows
* Conditional Table Columns
* Empty States

### Used In

* AttendanceHistory
* LeaveHistory
* PaySlipList

---

## 11. Tailwind CSS Topics

### Topics Used

* Flexbox
* Grid
* Responsive Design
* Hover Effects
* Animations
* Utility Classes
* Custom Utility Layers
* @apply
* Responsive Breakpoints

### Example

```jsx
className="grid grid-cols-1 sm:grid-cols-3 gap-4"
```

### Custom Utility Example

```css
.btn-primary{
   @apply bg-indigo-600 text-white;
}
```

---

## 12. Component Architecture

### Project Structure Includes

* Pages
* Components
* Reusable UI
* Nested Components
* Layout Components

### Examples

* Layout
* Sidebar
* Dashboard
* EmployeeCard

---

## 13. Date Handling

### Library Used

* date-fns

### Topics Covered

* Date Formatting
* Date Comparison

### Example

```jsx
format(new Date(), "MMMM yyyy")
```

---

## 14. CRUD Concept Topics

Even though dummy data is used, your project structure supports:

* Create Employee
* Read Employee
* Update Employee
* Delete Employee

### Used In

* Employees Module
* Leave Module
* Payslip Module

---

## 15. Admin vs Employee Role-Based Rendering

### Example

```jsx
if(data.role === "ADMIN")
{isAdmin && <AdminDashboard/>}
```

---

## 16. Reusable Components

### Examples

* Loading
* EmployeeCard
* ProfileForm
* CheckInButton
* LeaveHistory
* PaySlipList

---

## 17. Animations

### Topics Covered

* CSS Keyframes
* Tailwind Animations
* Fade In
* Slide Up

### Examples

```css
.animate-fade-in
.animate-slide-up
```

---

## 18. Browser APIs

### Used APIs

* `window.print()`
* `window.open()`
* `confirm()`

---

## 19. Icons Integration

### Library Used

* lucide-react

### Examples

```jsx
<Lock/>
<Plus/>
<Loader2/>
```

---

## 20. Real Project Concepts Learned

Your project teaches:

* Dashboard Systems
* Authentication UI
* Employee Management
* Attendance Systems
* Leave Management
* Payroll System
* Admin Panel Design
* Role-Based UI

---

# 📂 Suggested Project Structure

```bash
src/
│
├── components/
├── pages/
├── layouts/
├── routes/
├── hooks/
├── utils/
├── data/
├── assets/
└── App.jsx
```

---

# ⚙️ Installation

```bash
# Clone Repository
git clone <repository-url>

# Install Dependencies
npm install

# Start Development Server
npm run dev
```

---

# 📸 Screens Included

* Dashboard
* Employee Management
* Attendance
* Leave Management
* Payslips
* Settings
* Authentication Pages

---

# 🔥 Future Improvements

* Backend Integration
* JWT Authentication
* Database Support
* API Integration
* Real-Time Attendance
* Export Reports
* Email Notifications

---

# 👨‍💻 Author

Developed using ReactJS and Tailwind CSS for learning modern frontend development concepts.
