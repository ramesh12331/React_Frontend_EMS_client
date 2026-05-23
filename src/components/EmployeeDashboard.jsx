// Import icons from lucide-react
import {
  ArrowRightIcon,
  Calendar1Icon,
  DollarSignIcon,
  FileTextIcon
} from 'lucide-react';

// Import React library
import React from 'react'

// Import Link component for navigation
import { Link } from 'react-router-dom';

// EmployeeDashboard component
// Receives dashboard data as props
const EmployeeDashboard = ({ data }) => {

  /* ==================================================
     EMPLOYEE DATA
  ================================================== */

  // Extract employee object from data
  const emp = data.employee;

  /* ==================================================
     DASHBOARD CARDS DATA
  ================================================== */

  /*
    Each object represents one dashboard statistic card.

    Properties:
    - icon
    - value
    - title
    - subtitle
  */
  const cards = [

    // Attendance card
    {
      icon: Calendar1Icon,
      value: data.currentMonthAttendance,
      title: "Days Present",
      subtitle: "This month",
    },

    // Pending leave card
    {
      icon: FileTextIcon,
      value: data.pendingLeaves,
      title: "Pending Leaves",
      subtitle: "Awaiting approval",
    },

    // Latest salary card
    {
      icon: DollarSignIcon,

      /*
        Optional chaining used:
        Prevents errors if latestPayslip is null.
      */
      value: data.latestPayslip
        ? `$${data.latestPayslip.netSalary?.toLocaleString()}`
        : "N/A",

      title: "Latest Payslip",

      /*
        TYPO FIX:
        "Most resent payout"
        → "Most recent payout"
      */
      subtitle: "Most recent payout",
    },
  ]

  return (

    /*
      Main dashboard container
    */
    <div className='animate-fade-in'>

      {/* ==================================================
          PAGE HEADER
      ================================================== */}

      <div className='page-header'>

        {/* Welcome heading */}
        <h1>

          Welcome, {emp?.firstName}!

        </h1>

        {/* Employee role & department */}
        <p className='page-subtitle'>

          {emp?.position}
          {" - "}
          {emp?.department || "No Department"}

        </p>

      </div>

      {/* ==================================================
          DASHBOARD CARDS GRID
      ================================================== */}

      <div
        className='
          grid
          grid-cols-1
          sm:grid-cols-3
          gap-4 sm:gap-5
          mb-8
        '
      >

        {/*
          map() dynamically creates cards
        */}
        {
          cards.map((card, index) => (

            <div

              key={index}

              className='
                card card-hover
                p-5 sm:p-6
                relative overflow-hidden
                group
                flex items-center justify-between
              '
            >

              {/* ==================================================
                  LEFT CONTENT
              ================================================== */}

              <div>

                {/* Decorative side line */}
                <div
                  className='
                    absolute left-0 top-0 bottom-0
                    w-1 rounded-r-full
                    bg-slate-500/70
                    group-hover:bg-indigo-500/70
                  '
                />

                {/* Card title */}
                <p className='text-sm font-medium text-slate-700'>

                  {card.title}

                </p>

                {/* Card value */}
                <p className='text-2xl font-bold text-slate-900 mt-1'>

                  {card.value}

                </p>

              </div>

              {/* ==================================================
                  RIGHT ICON
              ================================================== */}

              {/* Dynamic icon rendering */}
              <card.icon
                className='
                  size-10
                  p-2.5
                  rounded-lg
                  bg-slate-100
                  text-slate-600

                  group-hover:bg-indigo-50
                  group-hover:text-indigo-600

                  transition-colors duration-200
                '
              />

            </div>
          ))
        }

      </div>

      {/* ==================================================
          ACTION BUTTONS
      ================================================== */}

      <div className='flex flex-col sm:flex-row gap-3'>

        {/* Attendance button */}
        <Link

          to="/attendance"

          className='
            btn-primary
            text-center
            inline-flex
            items-center
            justify-center
            gap-2
          '
        >

          Mark Attendance

          {/* Right arrow icon */}
          <ArrowRightIcon className='w-4 h-4' />

        </Link>

        {/* Leave button */}
        <Link

          to="/leave"

          className='btn-secondary text-center'
        >

          Apply for Leave

        </Link>

      </div>

    </div>
  )
}

// Export component
export default EmployeeDashboard


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays employee dashboard overview.
- Shows attendance, leaves, and salary details.

==================================================
2. DATA PROP
==================================================

Receives:

data = {
  employee,
  currentMonthAttendance,
  pendingLeaves,
  latestPayslip
}

==================================================
3. EMPLOYEE OBJECT
==================================================

const emp = data.employee

Used for:
-----------
✔ Employee name
✔ Position
✔ Department

==================================================
4. DASHBOARD CARDS
==================================================

cards array stores:
--------------------
✔ Icon
✔ Value
✔ Title
✔ Subtitle

Benefits:
---------
- Dynamic rendering
- Cleaner code
- Easy scalability

==================================================
5. map() FUNCTION
==================================================

cards.map((card,index)=>(...))

Purpose:
---------
- Loops through cards array
- Generates dashboard cards dynamically

==================================================
6. OPTIONAL CHAINING
==================================================

emp?.firstName

Meaning:
---------
- Prevents application crash
- Handles undefined/null safely

==================================================
7. LATEST PAYSLIP LOGIC
==================================================

data.latestPayslip
  ? salary
  : "N/A"

Purpose:
---------
- Shows salary if available
- Otherwise displays "N/A"

==================================================
8. DYNAMIC ICON RENDERING
==================================================

<card.icon />

Meaning:
---------
- Dynamically renders icon component.

==================================================
9. ACTION BUTTONS
==================================================

A. Mark Attendance
-------------------
Navigates to:
--------------
/attendance

B. Apply for Leave
-------------------
Navigates to:
--------------
/leave

==================================================
10. RESPONSIVE GRID
==================================================

grid-cols-1
sm:grid-cols-3

Meaning:
---------
Mobile   → 1 column
Desktop  → 3 columns

==================================================
11. HOVER EFFECTS
==================================================

group-hover:bg-indigo-500/70

Effects:
---------
✔ Card accent animation
✔ Icon background changes
✔ Icon color changes

==================================================
12. IMPORTANT TYPO FIX
==================================================

Current:
--------
"Most resent payout"

Correct:
--------
"Most recent payout"

==================================================
13. COMPONENT FLOW
==================================================

Dashboard Loads
        ↓
Employee Data Received
        ↓
cards Array Created
        ↓
map() Generates Cards
        ↓
Buttons Render
        ↓
Dashboard Displayed

==================================================
14. DASHBOARD STRUCTURE
==================================================

-------------------------------------
| Welcome, Employee Name            |
| Position - Department             |
-------------------------------------

-------------------------------------
| Days Present                      |
| Pending Leaves                    |
| Latest Payslip                    |
-------------------------------------

-------------------------------------
| Mark Attendance | Apply Leave     |
-------------------------------------

==================================================
15. FINAL OUTPUT
==================================================

✔ Employee Welcome Section
✔ Attendance Statistics
✔ Leave Statistics
✔ Salary Information
✔ Navigation Buttons
✔ Responsive Layout
✔ Dynamic Icons
✔ Hover Animations
✔ Professional Dashboard UI

==================================================
*/