# React Hooks in Employee Management Project

## Overview

This project uses React Hooks extensively to manage state, handle side effects, and optimize performance in various modules like Dashboard, Leave Management, Attendance, Payslips, Settings, and Employee Management.

The primary hooks used are:

* `useState`
* `useEffect`
* `useCallback`

---

# 1. useState Hook

## Definition

`useState` is a React Hook used to create and manage state inside functional components.

It allows components to store dynamic data and update the UI whenever the data changes.

---

## Syntax

```javascript
const [state, setState] = useState(initialValue)
```

---

## Breakdown

| Part         | Meaning                  |
| ------------ | ------------------------ |
| state        | Current value            |
| setState     | Function to update value |
| initialValue | Default state value      |

---

## Example from Project

```javascript
const [loading, setLoading] = useState(true)
```

### Used In

* Dashboard
* Leave
* Attendance
* Payslips
* Settings

---

## Purpose in Project

### 1. Loading State

```javascript
const [loading, setLoading] = useState(true)
```

#### Purpose

Shows loading spinner while data loads.

---

### 2. Form Input Handling

```javascript
const [email, setEmail] = useState("")
```

#### Purpose

Stores user input values.

#### Used In

* LoginForm
* EmployeeForm

---

### 3. Modal Open/Close

```javascript
const [showModal, setShowModal] = useState(false)
```

#### Purpose

Controls popup visibility.

#### Used In

* ApplyLeaveModal
* ChangePasswordModal
* Employee Modal

---

### 4. Store API/Dummy Data

```javascript
const [employees, setEmployees] = useState([])
```

#### Purpose

Stores employee list data.

---

## Flow in Project

```text
User Action
     ↓
setState() Runs
     ↓
Component Re-renders
     ↓
UI Updates Automatically
```

---

# 2. useEffect Hook

## Definition

`useEffect` is a React Hook used to handle side effects in components.

### Side Effects Include

* API calls
* Data fetching
* Timers
* DOM updates
* Event listeners

---

## Syntax

```javascript
useEffect(() => {

}, [])
```

---

## Dependency Array

| Syntax   | Meaning                |
| -------- | ---------------------- |
| []       | Run once on mount      |
| [value]  | Run when value changes |
| No array | Runs every render      |

---

## Example from Project

```javascript
useEffect(() => {
   fetchEmployees()
}, [])
```

---

## Purpose in Project

### 1. Fetch Data on Page Load

```javascript
useEffect(() => {
   fetchLeaves()
}, [])
```

#### Purpose

Loads leave data automatically.

---

### 2. Load Dashboard Data

```javascript
useEffect(() => {
   setData(dummyAdminDashboardData)
}, [])
```

#### Purpose

Initializes dashboard information.

---

### 3. Load Payslip by URL ID

```javascript
useEffect(() => {
   setPayslip(...)
}, [id])
```

#### Purpose

Reloads payslip when route changes.

#### Used In

* PrintPaySlip.jsx

---

## Flow in Project

```text
Component Loads
      ↓
useEffect Executes
      ↓
Data Fetching Happens
      ↓
State Updates
      ↓
UI Re-renders
```

---

# 3. useCallback Hook

## Definition

`useCallback` is a React Hook used to memoize functions.

It prevents unnecessary recreation of functions during re-renders.

---

## Syntax

```javascript
const memoizedFunction = useCallback(() => {
    
}, [])
```

---

## Why useCallback is Needed

Normally:

```javascript
const fetchData = () => {}
```

This function recreates on every render.

With `useCallback`:

```javascript
const fetchData = useCallback(() => {
}, [])
```

React remembers the same function reference.

---

## Example from Project

```javascript
const fetchLeaves = useCallback(() => {
   setLeaves(dummyLeaveData)
}, [])
```

### Used In

* Leave
* Attendance
* Employees
* Payslips

---

## Purpose in Project

### 1. Prevent Function Recreation

```javascript
const fetchEmployees = useCallback(() => {
}, [])
```

#### Purpose

Improves performance.

---

### 2. Stable Dependency for useEffect

```javascript
useEffect(() => {
   fetchEmployees()
}, [fetchEmployees])
```

#### Purpose

Prevents infinite loops.

---

## Flow in Project

```text
Component Re-renders
      ↓
useCallback Checks Dependencies
      ↓
If No Changes:
   Reuse Old Function
Else:
   Create New Function
```

---

# Hooks Used in Project

| Hook        | Purpose                |
| ----------- | ---------------------- |
| useState    | Manage component state |
| useEffect   | Handle side effects    |
| useCallback | Optimize functions     |

---

# Real Examples from Project

| Feature                 | Hook Used   |
| ----------------------- | ----------- |
| Loading Spinner         | useState    |
| Fetch Employees         | useEffect   |
| Memoized Fetch Function | useCallback |
| Open/Close Modal        | useState    |
| Fetch Payslip by ID     | useEffect   |
| Refresh Data            | useCallback |

---

# Simple Understanding

## useState

👉 Store and update data.

---

## useEffect

👉 Run code after rendering.

---

## useCallback

👉 Remember function to improve performance.

---

# Conclusion

React Hooks make functional components powerful, reusable, and easier to manage.

In this Employee Management Project:

* `useState` manages UI and data states.
* `useEffect` handles side effects and data loading.
* `useCallback` optimizes performance by memoizing functions.

These hooks help create efficient, clean, and scalable React applications.
