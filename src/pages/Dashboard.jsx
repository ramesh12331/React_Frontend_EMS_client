// Import React hooks
import React, {
  useEffect,
  useState
} from 'react'

// Import dummy dashboard data
import {
  dummyAdminDashboardData,
  dummyEmployeeDashboardData
} from '../assets/assets'

// Import loading component
import Loading from '../components/Loading'

// Import dashboard components
import EmployeeDashboard
from '../components/EmployeeDashboard'

import AdminDashboard
from '../components/AdminDashboard'

// Dashboard component
const Dashboard = () => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  /*
    Stores dashboard data
  */
  const [data, setData] = useState(null)

  /*
    Controls loading state
  */
  const [loading, setLoading] = useState(true)

  /* ==================================================
     FETCH DASHBOARD DATA
  ================================================== */

  useEffect(() => {

    /*
      Simulate dashboard API response

      Currently loads admin dashboard data.
    */

    setData(dummyAdminDashboardData)

    /*
      Example for employee dashboard:
      setData(dummyEmployeeDashboardData)
    */

    /*
      Simulate API loading delay
    */
    setTimeout(() => {

      // Stop loading spinner
      setLoading(false)

    }, 1000)

    /* ==================================================
       IMPORTANT FIX
    ==================================================

       Missing dependency array causes:
       --------------------------------
       ❌ Infinite re-render loop
       ❌ Multiple setTimeout executions
       ❌ Performance issues

       Correct:
       --------
       useEffect(() => { ... }, [])

    ================================================== */

  }, [])

  /* ==================================================
     LOADING STATE
  ================================================== */

  /*
    Show loading spinner while data loads
  */
  if (loading)

    return <Loading/>

  /* ==================================================
     ERROR / EMPTY STATE
  ================================================== */

  /*
    If dashboard data unavailable
  */
  if (!data)

    return (

      <p
        className='
          text-center
          text-slate-500
          py-12
        '
      >

        Failed to load dashboard

      </p>
    )

  /* ==================================================
     ROLE-BASED DASHBOARD
  ================================================== */

  /*
    ADMIN DASHBOARD
  */
  if (data.role === "ADMIN") {

    return (

      <AdminDashboard data={data} />

    )

  } else {

    /*
      EMPLOYEE DASHBOARD
    */
    return (

      <EmployeeDashboard data={data}/>

    )
  }

  /* ==================================================
     UNUSED RETURN
  ==================================================

     This section is unreachable because
     component already returns above.

     Can safely be removed.

  ================================================== */

  return (
    <div>

    </div>
  )
}

// Export component
export default Dashboard


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Main dashboard controller component.
- Decides whether to render:
    ✔ Admin Dashboard
    ✔ Employee Dashboard

==================================================
2. STATE VARIABLES
==================================================

data
------
Stores dashboard data.

loading
---------
Controls loading screen.

==================================================
3. DATA FETCHING
==================================================

useEffect(()=>{ ... }, [])

Purpose:
---------
✔ Loads dashboard data
✔ Simulates API request
✔ Stops loading after delay

==================================================
4. IMPORTANT FIX
==================================================

Current:
--------
useEffect(()=>{ ... })

Problem:
---------
Missing dependency array.

Effects:
---------
❌ Infinite re-renders
❌ Multiple timers
❌ Performance issues

Correct:
--------
useEffect(()=>{ ... }, [])

==================================================
5. LOADING STATE
==================================================

if(loading) return <Loading/>

Purpose:
---------
- Displays loading spinner while data loads.

==================================================
6. ERROR STATE
==================================================

if(!data)

Purpose:
---------
- Handles failed dashboard loading.

Displays:
-----------
"Failed to load dashboard"

==================================================
7. ROLE-BASED RENDERING
==================================================

ADMIN:
-------
<AdminDashboard />

EMPLOYEE:
----------
<EmployeeDashboard />

==================================================
8. DASHBOARD FLOW
==================================================

Dashboard Loads
        ↓
useEffect() Runs
        ↓
Dashboard Data Loaded
        ↓
Loading Spinner Stops
        ↓
Role Checked
        ↓
Correct Dashboard Rendered

==================================================
9. COMPONENTS USED
==================================================

A. Loading
-----------
Displays loading spinner.

B. AdminDashboard
------------------
Admin overview dashboard.

C. EmployeeDashboard
---------------------
Employee personal dashboard.

==================================================
10. UNUSED CODE
==================================================

Current:
--------
return (
  <div></div>
)

Problem:
---------
Unreachable code.

Reason:
--------
Component already returned earlier.

Recommendation:
----------------
Remove unused return block.

==================================================
11. RESPONSIVE BEHAVIOR
==================================================

Handled inside:
----------------
✔ AdminDashboard
✔ EmployeeDashboard

==================================================
12. COMPONENT STRUCTURE
==================================================

Dashboard
│
├── Loading State
├── Error State
├── AdminDashboard
└── EmployeeDashboard

==================================================
13. FINAL OUTPUT
==================================================

✔ Dashboard Loader
✔ Role-Based Dashboard
✔ Admin View
✔ Employee View
✔ Error Handling
✔ Simulated API Loading
✔ Conditional Rendering
✔ Clean Component Structure

==================================================
*/