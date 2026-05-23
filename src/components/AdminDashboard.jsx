// Import icons from lucide-react
import {
  Building2Icon,
  CalendarIcon,
  FileTextIcon,
  UserIcon
} from 'lucide-react'

// Import React library
import React from 'react'

// AdminDashboard component
// Receives dashboard data through props
const AdminDashboard = ({ data }) => {

  /* ==================================================
     DASHBOARD STATS ARRAY
  ================================================== */

  /*
    Each object represents one dashboard card.

    Properties:
    - icon      → Icon component
    - value     → Statistic number
    - label     → Main title
    - subtitle  → Small helper text
  */
  const stats = [

    // Total Employees card
    {
      icon: UserIcon,
      value: data.totalEmployees,
      label: "Total Employees",
      subtitle: "Active workforce",
    },

    // Departments card
    {
      icon: Building2Icon,
      value: data.totalDepartments,
      label: "Departments",
      subtitle: "Organization units",
    },

    // Attendance card
    {
      icon: CalendarIcon,
      value: data.todayAttendance,
      label: "Today's Attendance",
      subtitle: "Awaiting approval",
    },

    // Pending leaves card
    {
      icon: FileTextIcon,
      value: data.pendingLeaves,
      label: "Pending Leaves",
      subtitle: "Awaiting approval",
    },
  ]

  return (

    /*
      Main dashboard container

      animate-fade-in → Adds fade animation
    */
    <div className='animate-fade-in'>

      {/* ==================================================
          PAGE HEADER
      ================================================== */}
      <div className='page-header'>

        {/* Main heading */}
        <h1>Dashboard</h1>

        {/* Subtitle */}
        <p className='page-subtitle'>
          Welcome back, Admin - here's your overview
        </p>

      </div>

      {/* ==================================================
          STATS GRID
      ================================================== */}

      {/*
        Responsive grid layout

        grid-cols-1 → 1 column on mobile
        sm:grid-cols-2 → 2 columns on tablets
        lg:grid-cols-4 → 4 columns on desktop
      */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8'>

        {/*
          map() loops through stats array
          and creates dashboard cards dynamically.
        */}
        {
          stats.map((s) => (

            /*
              Dashboard card
            */
            <div
              key={s.label}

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

                {/* Decorative vertical line */}
                <div
                  className='
                    absolute left-0 top-0 bottom-0
                    w-1 rounded-r-full
                    bg-slate-500/70
                    group-hover:bg-indigo-500/70
                  '
                />

                {/* Card label */}
                <p className='text-sm font-medium text-slate-700'>
                  {s.label}
                </p>

                {/* Card value */}
                <p className='text-2xl font-bold text-slate-900 mt-1'>
                  {s.value}
                </p>

              </div>

              {/* ==================================================
                  RIGHT ICON
              ================================================== */}

              {/* Dynamic icon component */}
              <s.icon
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
    </div>
  )
}

// Export component
export default AdminDashboard


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays admin dashboard overview.
- Shows key statistics in card format.

==================================================
2. DATA PROP
==================================================

Component receives:

data = {
  totalEmployees,
  totalDepartments,
  todayAttendance,
  pendingLeaves
}

These values are displayed dynamically.

==================================================
3. stats ARRAY
==================================================

Stores dashboard card information.

Each object contains:
---------------------
✔ icon
✔ value
✔ label
✔ subtitle

Benefits:
---------
- Cleaner code
- Easy scalability
- Dynamic rendering

==================================================
4. map() FUNCTION
==================================================

stats.map((s) => (...))

Purpose:
---------
- Loops through stats array.
- Creates cards dynamically.

==================================================
5. DASHBOARD CARDS
==================================================

Each card contains:
-------------------
✔ Decorative side line
✔ Label
✔ Numeric value
✔ Icon

==================================================
6. DYNAMIC ICON RENDERING
==================================================

<s.icon />

Explanation:
-------------
- React treats icon component dynamically.
- Displays different icons for each card.

==================================================
7. RESPONSIVE GRID
==================================================

grid-cols-1
sm:grid-cols-2
lg:grid-cols-4

Meaning:
---------
Mobile   → 1 card per row
Tablet   → 2 cards per row
Desktop  → 4 cards per row

==================================================
8. HOVER EFFECTS
==================================================

group-hover:bg-indigo-500/70
group-hover:text-indigo-600

Effects:
---------
✔ Card accent color changes
✔ Icon background changes
✔ Icon text color changes

==================================================
9. TAILWIND CLASSES USED
==================================================

grid                 → Grid layout
gap-4                → Space between cards
rounded-lg           → Rounded corners
overflow-hidden      → Prevents overflow
transition-colors    → Smooth hover transition
animate-fade-in      → Fade animation

==================================================
10. COMPONENT FLOW
==================================================

Dashboard Loads
        ↓
data Prop Received
        ↓
stats Array Created
        ↓
map() Loops Through Data
        ↓
Cards Render Dynamically
        ↓
Dashboard Displayed

==================================================
11. DASHBOARD STRUCTURE
==================================================

-----------------------------------------
| Dashboard Heading                     |
| Welcome Message                       |
-----------------------------------------

-----------------------------------------
| Employees | Departments | Attendance |
| Leaves                                 |
-----------------------------------------

==================================================
12. FINAL OUTPUT
==================================================

✔ Admin Overview
✔ Dynamic Statistics
✔ Responsive Grid Layout
✔ Hover Animations
✔ Dynamic Icons
✔ Professional Dashboard UI
✔ Scalable Card System

==================================================
*/