// Import React hooks
import {
  useCallback,
  useEffect,
  useState
} from "react"

// Import dummy attendance data
import { dummyAttendanceData }
from "../assets/assets"

// Import loading component
import Loading from "../components/Loading"

// Import attendance components
import CheckInButton
from "../components/attendance/CheckInButton"

import AttendanceStats
from "../components/attendance/AttendanceStats"

import AttendanceHistory
from "../components/attendance/AttendanceHistory"

// Attendance page component
const Attendence = () => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  /*
    Stores attendance history records
  */
  const [history, setHistory] = useState([])

  /*
    Controls loading state
  */
  const [loading, setLoading] = useState(true)

  /*
    Determines whether employee account is deleted
  */
  const [isDeleted, setIsDeleted] = useState(false)

  /* ==================================================
     FETCH ATTENDANCE DATA
  ================================================== */

  /*
    useCallback prevents function recreation
    on every render.
  */
  const fetchData = useCallback(async () => {

    /*
      Set attendance history
    */
    setHistory(dummyAttendanceData)

    /*
      Simulate API delay
    */
    setTimeout(() => {

      // Stop loading
      setLoading(false)

    }, 1000)

  }, [])

  /* ==================================================
     LOAD DATA ON COMPONENT MOUNT
  ================================================== */

  useEffect(() => {

    /*
      Fetch attendance data
    */
    fetchData()

  }, [fetchData])

  /* ==================================================
     LOADING STATE
  ================================================== */

  /*
    Show loading spinner while fetching data
  */
  if (loading)

    return <Loading/>

  /* ==================================================
     FIND TODAY'S RECORD
  ================================================== */

  // Current date
  const today = new Date()

  /*
    Reset time to midnight
    to compare only date values
  */
  today.setHours(0, 0, 0, 0)

  /*
    Find today's attendance record
  */
  const todayRecord = history.find((r) =>

    new Date(r.date).toDateString()
    ===
    today.toDateString()
  )

  return (

    /*
      Main page container
    */
    <div className="animate-fade-in">

      {/* ==================================================
          PAGE HEADER
      ================================================== */}

      <div className="page-header">

        {/* Page title */}
        <h1 className="page-title">

          Attendance

        </h1>

        {/* Subtitle */}
        <p className="page-subtitle">

          Track your work hours and daily check-ins

        </p>

      </div>

      {/* ==================================================
          DELETED ACCOUNT CHECK
      ================================================== */}

      {
        isDeleted ? (

          /*
            Warning message if account deleted
          */
          <div
            className='
              mb-6
              p-6

              bg-rose-50
              border border-rose-200

              rounded-2xl
              text-center
            '
          >

            <p className='text-rose-600'>

              You can no longer clock in or out
              because your employee records
              have been marked as deleted.

            </p>

          </div>

        ) : (

          /*
            Attendance action section
          */
          <div className='mb-8'>

            <CheckInButton

              /*
                Pass today's attendance record
              */
              todayRecord={todayRecord}

              /*
                Refresh data after action
              */
              onAction={fetchData}
            />

          </div>
        )
      }

      {/* ==================================================
          ATTENDANCE STATS
      ================================================== */}

      <AttendanceStats
        history={history}
      />

      {/* ==================================================
          ATTENDANCE HISTORY TABLE
      ================================================== */}

      <AttendanceHistory
        history={history}
      />

    </div>
  )
}

// Export component
export default Attendence


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Main attendance management page.
- Allows employees to:
    ✔ View attendance history
    ✔ Track work hours
    ✔ Clock in/out
    ✔ View attendance statistics

==================================================
2. STATE VARIABLES
==================================================

history
---------
Stores attendance records.

loading
---------
Controls loading screen.

isDeleted
-----------
Determines if employee account is deleted.

==================================================
3. DATA FETCHING
==================================================

fetchData()

Purpose:
---------
✔ Loads attendance records
✔ Simulates API request

==================================================
4. useCallback()
==================================================

useCallback(async ()=>{}, [])

Purpose:
---------
- Prevents function recreation
- Improves performance
- Useful in useEffect dependency arrays

==================================================
5. useEffect()
==================================================

useEffect(()=>{ fetchData() }, [])

Purpose:
---------
- Loads attendance data
- Runs on component mount

==================================================
6. LOADING STATE
==================================================

if (loading) return <Loading/>

Purpose:
---------
- Shows loading spinner while data loads

==================================================
7. TODAY RECORD LOGIC
==================================================

history.find(...)

Purpose:
---------
- Finds attendance record for current date

==================================================
8. DATE COMPARISON
==================================================

toDateString()

Purpose:
---------
- Compares only date values
- Ignores time values

==================================================
9. CONDITIONAL RENDERING
==================================================

A. DELETED ACCOUNT
-------------------
Displays warning message.

B. ACTIVE ACCOUNT
------------------
Displays CheckInButton component.

==================================================
10. COMPONENTS USED
==================================================

A. Loading
-----------
Shows loading spinner.

B. CheckInButton
-----------------
Handles clock-in/clock-out.

C. AttendanceStats
-------------------
Displays attendance statistics.

D. AttendanceHistory
---------------------
Displays attendance records table.

==================================================
11. ATTENDANCE FLOW
==================================================

Attendance Page Loads
        ↓
fetchData() Executes
        ↓
Loading Spinner Appears
        ↓
Attendance Data Loaded
        ↓
Today's Record Found
        ↓
Page Components Render

==================================================
12. CHECK-IN FLOW
==================================================

User Clicks Check-In
        ↓
CheckInButton Executes
        ↓
onAction(fetchData) Runs
        ↓
Attendance Data Refreshes

==================================================
13. IMPORTANT TYPO NOTE
==================================================

Current Component Name:
------------------------
Attendence

Correct Spelling:
------------------
Attendance

Recommendation:
----------------
Rename file and component for consistency.

==================================================
14. PAGE STRUCTURE
==================================================

-----------------------------------
| Attendance                      |
| Track work hours...             |
-----------------------------------
| Clock In / Clock Out Button     |
-----------------------------------
| Attendance Stats                |
-----------------------------------
| Attendance History Table        |
-----------------------------------

==================================================
15. FINAL OUTPUT
==================================================

✔ Attendance Dashboard
✔ Loading State
✔ Attendance Tracking
✔ Check-In Button
✔ Attendance Statistics
✔ Attendance History
✔ Deleted Account Warning
✔ Responsive Layout
✔ Smooth Animations

==================================================
*/