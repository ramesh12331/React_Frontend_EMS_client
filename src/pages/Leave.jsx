// Import React hooks
import {
  useCallback,
  useEffect,
  useState
} from "react"

// Import dummy leave data
import { dummyLeaveData }
from "../assets/assets"

// Import loading component
import Loading from "../components/Loading"

// Import icons
import {
  ThermometerIcon,
  UmbrellaIcon,
  PalmtreeIcon,
  PlusIcon
} from 'lucide-react'

// Import leave components
import LeaveHistory
from "../components/leave/LeaveHistory"

import ApplyLeaveModal
from "../components/leave/ApplyLeaveModal"

// Leave page component
const Leave = () => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  /*
    Stores leave applications
  */
  const [leaves, setLeaves] = useState([])

  /*
    Controls loading spinner
  */
  const [loading, setLoading] = useState(true)

  /*
    Controls Apply Leave modal
  */
  const [showModel, setShowModel] = useState(false)

  /*
    Indicates whether employee account is deleted
  */
  const [isDeleted, setIsDeleted] = useState(false)

  /*
    Determines admin view
  */
  const isAdmin = false

  /* ==================================================
     FETCH LEAVE DATA
  ================================================== */

  const fetchLeaves = useCallback(() => {

    // Set leave data
    setLeaves(dummyLeaveData)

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

    fetchLeaves()

  }, [fetchLeaves])

  /* ==================================================
     LOADING STATE
  ================================================== */

  if (loading)

    return <Loading/>

  /* ==================================================
     LEAVE STATISTICS
  ================================================== */

  /*
    Approved leaves only
  */
  const approvedLeaves = leaves.filter(
    (l) => l.status === "APPROVED"
  )

  /* ==================================================
     LEAVE COUNTS
  ================================================== */

  /*
    FIX:
    "SINK" → "SICK"
  */
  const sickCount = approvedLeaves.filter(
    (l) => l.type === "SICK"
  ).length

  const casualCount = approvedLeaves.filter(
    (l) => l.type === "CASUAL"
  ).length

  /*
    FIX:
    annulCount → annualCount
  */
  const annualCount = approvedLeaves.filter(
    (l) => l.type === "ANNUAL"
  ).length

  /* ==================================================
     LEAVE STATS ARRAY
  ================================================== */

  const leaveStats = [

    {
      label: "Sick Leave",
      value: sickCount,
      icon: ThermometerIcon
    },

    {
      label: "Casual Leave",
      value: casualCount,
      icon: UmbrellaIcon
    },

    {
      label: "Annual Leave",
      value: annualCount,
      icon: PalmtreeIcon
    },
  ]

  return (

    /*
      Main page container
    */
    <div className="animate-fade-in">

      {/* ==================================================
          PAGE HEADER
      ================================================== */}

      <div
        className='
          flex flex-col sm:flex-row

          justify-between
          items-start sm:items-center

          gap-4
          mb-8
        '
      >

        {/* Title section */}
        <div>

          <h1 className='page-title'>

            Leave Management

          </h1>

          <p className='page-subtitle'>

            {
              isAdmin

                ? "Manage leave applications"

                : "Your leave history and requests"
            }

          </p>

        </div>

        {/* ==================================================
            APPLY LEAVE BUTTON
        ================================================== */}

        {
          !isAdmin && !isDeleted && (

            <button

              onClick={() =>
                setShowModel(true)
              }

              className='
                btn-primary

                flex items-center gap-2

                w-full sm:w-auto

                justify-center
              '
            >

              {/* Plus icon */}
              <PlusIcon className='w-4 h-4'/>

              Apply for Leave

            </button>
          )
        }

      </div>

      {/* ==================================================
          EMPLOYEE LEAVE STATS
      ================================================== */}

      {
        !isAdmin && (

          <div
            className='
              grid

              grid-cols-1
              sm:grid-cols-3

              gap-4 sm:gap-5
              mb-8
            '
          >

            {/* Generate stat cards */}
            {leaveStats.map((s) => (

              <div

                key={s.label}

                className='
                  card card-hover

                  p-5 sm:p-6

                  flex items-center gap-4

                  relative overflow-hidden
                  group
                '
              >

                {/* Decorative side line */}
                <div
                  className='
                    absolute
                    left-0 top-0 bottom-0

                    w-1
                    rounded-r-full

                    bg-slate-500/70

                    group-hover:bg-indigo-500
                  '
                />

                {/* Icon container */}
                <div
                  className='
                    p-3

                    bg-slate-100
                    rounded-lg

                    group-hover:bg-indigo-50

                    transition-colors duration-200
                  '
                >

                  {/* Dynamic icon */}
                  <s.icon
                    className='
                      w-5 h-5

                      text-slate-600

                      group-hover:text-indigo-600

                      transition-colors duration-200
                    '
                  />

                </div>

                {/* Stat content */}
                <div>

                  {/* Label */}
                  <p className='text-sm text-slate-500'>

                    {s.label}

                  </p>

                  {/* Value */}
                  <p
                    className='
                      text-2xl
                      font-bold
                      text-slate-900
                      tracking-tight
                    '
                  >

                    {s.value}

                    {" "}

                    <span
                      className='
                        text-sm
                        font-normal
                        text-slate-400
                      '
                    >

                      taken

                    </span>

                  </p>

                </div>

              </div>
            ))}

          </div>
        )
      }

      {/* ==================================================
          LEAVE HISTORY TABLE
      ================================================== */}

      <LeaveHistory

        leaves={leaves}

        isAdmin={isAdmin}

        /*
          Refresh leave list after update
        */
        onUpdate={fetchLeaves}
      />

      {/* ==================================================
          APPLY LEAVE MODAL
      ================================================== */}

      <ApplyLeaveModal

        /*
          Controls modal visibility
        */
        open={showModel}

        /*
          Close modal
        */
        onClose={() =>
          setShowModel(false)
        }

        /*
          Refresh leave list after submission
        */
        onSuccess={fetchLeaves}
      />

    </div>
  )
}

// Export component
export default Leave


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Main leave management page.
- Allows employees/admins to:
    ✔ View leave history
    ✔ Apply for leave
    ✔ Track leave statistics
    ✔ Manage leave requests

==================================================
2. STATE VARIABLES
==================================================

leaves
--------
Stores leave records.

loading
---------
Controls loading spinner.

showModel
-----------
Controls Apply Leave modal.

isDeleted
-----------
Indicates deleted employee account.

isAdmin
---------
Determines admin/employee view.

==================================================
3. DATA FETCHING
==================================================

fetchLeaves()

Purpose:
---------
✔ Loads leave records
✔ Simulates API request
✔ Stops loading after delay

==================================================
4. useCallback()
==================================================

Purpose:
---------
- Prevents unnecessary function recreation.
- Improves performance.

==================================================
5. useEffect()
==================================================

Purpose:
---------
- Loads leave data on component mount.

==================================================
6. LOADING STATE
==================================================

if (loading) return <Loading/>

Purpose:
---------
- Displays loading spinner while data loads.

==================================================
7. LEAVE STATISTICS
==================================================

Approved leaves only:
----------------------
✔ Sick Leave
✔ Casual Leave
✔ Annual Leave

==================================================
8. LEAVE COUNT CALCULATIONS
==================================================

approvedLeaves.filter(...)

Purpose:
---------
- Counts leave types dynamically.

==================================================
9. IMPORTANT FIXES
==================================================

A. TYPO FIX
------------
Current:
--------
"SINK"

Correct:
--------
"SICK"

B. VARIABLE NAME FIX
---------------------
Current:
--------
annulCount

Correct:
--------
annualCount

==================================================
10. CONDITIONAL RENDERING
==================================================

A. ADMIN VIEW
--------------
✔ Manage leave applications
✔ No employee stats

B. EMPLOYEE VIEW
-----------------
✔ Leave statistics
✔ Apply leave button

==================================================
11. LEAVE STAT CARDS
==================================================

Displays:
-----------
✔ Icon
✔ Leave count
✔ Leave type

==================================================
12. APPLY LEAVE FLOW
==================================================

User Clicks Button
        ↓
Modal Opens
        ↓
Form Submitted
        ↓
fetchLeaves() Refreshes Data

==================================================
13. COMPONENTS USED
==================================================

A. Loading
-----------
Loading spinner.

B. LeaveHistory
----------------
Displays leave records.

C. ApplyLeaveModal
-------------------
Leave request form modal.

==================================================
14. RESPONSIVE DESIGN
==================================================

✔ Responsive grid
✔ Mobile-friendly header
✔ Flexible cards
✔ Adaptive layouts

==================================================
15. PAGE STRUCTURE
==================================================

-----------------------------------
| Leave Management                |
| Leave stats                     |
-----------------------------------
| Sick Leave                      |
| Casual Leave                    |
| Annual Leave                    |
-----------------------------------
| Leave History Table             |
-----------------------------------
| Apply Leave Modal               |
-----------------------------------

==================================================
16. FINAL OUTPUT
==================================================

✔ Leave Management Dashboard
✔ Leave Statistics
✔ Leave History Table
✔ Apply Leave Modal
✔ Loading Spinner
✔ Responsive Layout
✔ Dynamic Leave Counts
✔ Smooth UI Animations

==================================================
*/