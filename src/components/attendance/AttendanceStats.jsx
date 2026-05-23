// Import icons from lucide-react
import {
  AlertCircleIcon,
  CalendarIcon,
  ClockIcon
} from 'lucide-react';

// Import React library
import React from 'react'

// AttendanceStats component
// Props:
// history → attendance records array
const AttendanceStats = ({ history }) => {

  /* ==================================================
     TOTAL PRESENT CALCULATION
  ================================================== */

  /*
    Counts employees marked:
    - PRESENT
    - LATE
  */

  /*
    FIX:
    Use logical OR (||)
    instead of bitwise OR (|)
  */
  const totalPresent = history.filter(
    (h) =>
      h.status === "PRESENT" ||
      h.status === "LATE"
  ).length;

  /* ==================================================
     TOTAL LATE CALCULATION
  ================================================== */

  // Counts late arrivals
  const totalLate = history.filter(
    (h) => h.status === "LATE"
  ).length;

  /* ==================================================
     STATS ARRAY
  ================================================== */

  /*
    Stores dashboard statistics.
    
    Each object contains:
    - label
    - value
    - icon
  */
  const stats = [

    // Present days stat
    {
      label: "Days Present",
      value: totalPresent,
      icon: CalendarIcon,
    },

    // Late arrivals stat
    {
      label: "Late Arrivals",
      value: totalLate,
      icon: AlertCircleIcon,
    },

    // Average work hours stat
    {
      label: "Avg. Work Hrs",
      value: "8.5 Hrs",
      icon: ClockIcon,
    },
  ]

  return (

    /*
      Responsive stats grid
    */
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
        map() dynamically generates stat cards
      */}
      {stats.map((s) => (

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

          {/* ==================================================
              LEFT DECORATIVE LINE
          ================================================== */}

          <div
            className='
              absolute
              left-0 top-0 bottom-0

              w-1
              rounded-r-full

              bg-slate-500/70
              group-hover:bg-indigo-500/70
            '
          />

          {/* ==================================================
              ICON CONTAINER
          ================================================== */}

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

          {/* ==================================================
              TEXT CONTENT
          ================================================== */}

          <div>

            {/* Stat label */}
            <p className='text-sm text-slate-500'>

              {s.label}

            </p>

            {/* Stat value */}
            <p
              className='
                text-2xl
                font-medium
                text-slate-900
                tracking-tight
              '
            >

              {s.value}

            </p>

          </div>

        </div>
      ))}

    </div>
  )
}

// Export component
export default AttendanceStats


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays attendance statistics cards.
- Shows:
    ✔ Days Present
    ✔ Late Arrivals
    ✔ Average Working Hours

==================================================
2. PROPS USED
==================================================

history
---------
Array of attendance records.

==================================================
3. TOTAL PRESENT CALCULATION
==================================================

const totalPresent = history.filter(...)

Counts:
--------
✔ PRESENT
✔ LATE

Reason:
--------
Late employees are still considered present.

==================================================
4. IMPORTANT FIX
==================================================

Current:
--------
h.status === "PRESENT" | h.status === "LATE"

Problem:
---------
Uses bitwise OR operator.

Correct:
--------
h.status === "PRESENT" || h.status === "LATE"

Reason:
--------
Logical OR should be used in conditions.

==================================================
5. TOTAL LATE CALCULATION
==================================================

Counts records where:
----------------------
status === "LATE"

==================================================
6. stats ARRAY
==================================================

Stores stat card data.

Each object contains:
----------------------
✔ label
✔ value
✔ icon

Benefits:
---------
✔ Cleaner code
✔ Dynamic rendering
✔ Easy scalability

==================================================
7. map() FUNCTION
==================================================

stats.map((s)=>(...))

Purpose:
---------
- Loops through stats array.
- Generates stat cards dynamically.

==================================================
8. DYNAMIC ICON RENDERING
==================================================

<s.icon />

Purpose:
---------
- Dynamically renders icons.

==================================================
9. HOVER EFFECTS
==================================================

group-hover:bg-indigo-50
group-hover:text-indigo-600

Effects:
---------
✔ Icon background changes
✔ Icon color changes
✔ Decorative line color changes

==================================================
10. RESPONSIVE DESIGN
==================================================

grid-cols-1
sm:grid-cols-3

Meaning:
---------
Mobile   → 1 card per row
Desktop  → 3 cards per row

==================================================
11. CARD STRUCTURE
==================================================

-----------------------------------
| |  [Icon]  Days Present         |
| |           25                  |
-----------------------------------

Left colored line changes on hover.

==================================================
12. COMPONENT FLOW
==================================================

AttendanceStats Loads
        ↓
history Prop Received
        ↓
Statistics Calculated
        ↓
stats Array Created
        ↓
map() Generates Cards
        ↓
Cards Displayed

==================================================
13. TAILWIND CLASSES USED
==================================================

grid                  → Grid layout
gap-4                 → Spacing between cards
rounded-lg            → Rounded corners
overflow-hidden       → Prevent overflow
transition-colors     → Smooth color animation
group-hover           → Hover interaction

==================================================
14. FINAL OUTPUT
==================================================

✔ Attendance Statistics
✔ Present Count
✔ Late Count
✔ Work Hours Display
✔ Dynamic Icons
✔ Hover Animations
✔ Responsive Grid Layout
✔ Modern Dashboard Cards

==================================================
*/