// Import React and useState hook
import React, { useState } from 'react'

// Import icons from lucide-react
import {
  Loader2Icon,
  LogOutIcon,
  LogInIcon
} from 'lucide-react'

// CheckInButton component
// Props:
// todayRecord → today's attendance record
// onAction    → callback after check-in/out
const CheckInButton = ({ todayRecord, onAction }) => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Controls loading spinner
  const [loading, setLoading] = useState(false)

  /* ==================================================
     HANDLE ATTENDANCE ACTION
  ================================================== */

  const handleAttendance = async () => {

    // Start loading
    setLoading(true)

    /*
      Simulates API request delay
    */
    setTimeout(() => {

      // Stop loading
      setLoading(false)

      // Execute parent callback
      onAction()

    }, 1000)
  }

  /* ==================================================
     CHECK IF DAY IS COMPLETED
  ================================================== */

  /*
    If employee already checked out:
    Show completion message.
  */
  if (todayRecord?.checkOut) {

    return (

      <div
        className='
          flex flex-col
          items-center justify-center
          p-8

          bg-slate-50
          rounded-2xl
          border border-slate-200
        '
      >

        {/* Completion heading */}
        <h3
          className='
            text-lg
            font-bold
            text-slate-900
          '
        >

          Work Day Completed

        </h3>

        {/* Completion subtitle */}
        <p
          className='
            text-slate-500
            text-sm
            mt-1
          '
        >

          Great job! See you tomorrow

        </p>

      </div>
    )
  }

  /* ==================================================
     CHECK-IN STATUS
  ================================================== */

  /*
    true  → User already checked in
    false → User not checked in yet
  */

  /*
    FIX:
    todayRecord?.isCheckIn
    should ideally be:
    todayRecord?.checkIn
  */
  const isCheckIn = !!todayRecord?.checkIn;

  return (

    /*
      Floating button container
    */
    <div
      className='
        absolute
        bottom-4 right-4

        flex flex-col

        /*
          FIX:
          z-1 is invalid Tailwind class.
          Use z-10 instead.
        */
        z-10
      '
    >

      {/* ==================================================
          ATTENDANCE BUTTON
      ================================================== */}

      <button

        onClick={handleAttendance}

        disabled={loading}

        className={`
          w-full
          max-w-xs

          flex justify-between items-center
          gap-8

          p-4
          rounded-xl

          bg-linear-to-br
          text-white

          ${
            isCheckIn

              /*
                Clock-out button color
              */
              ? "from-slate-700 to-slate-900"

              /*
                Clock-in button color
              */
              : "from-indigo-600 to-indigo-700"
          }
        `}
      >

        {/* ==================================================
            LEFT ICON
        ================================================== */}

        {
          loading

            /*
              Loading spinner
            */
            ? (
              <Loader2Icon
                className='size-7 animate-spin'
              />
            )

            : isCheckIn

            /*
              Logout icon
            */
            ? (
              <LogOutIcon className='size-7'/>
            )

            /*
              Login icon
            */
            : (
              <LogInIcon className='size-7'/>
            )
        }

        {/* ==================================================
            TEXT CONTENT
        ================================================== */}

        <div
          className='
            relative
            flex flex-col
            items-center
            text-center
          '
        >

          {/* Main button text */}
          <h2
            className='
              text-lg
              font-medium
              mb-1
            '
          >

            {
              loading

                ? "Proceeding..."

                : isCheckIn

                ? "Clock Out"

                : "Clock In"
            }

          </h2>

          {/* Subtitle */}
          <p
            className='
              text-xs
              opacity-80
            '
          >

            {
              isCheckIn

                ? "Click to end your shift"

                : "Start your work day"
            }

          </p>

        </div>

      </button>

    </div>
  )
}

// Export component
export default CheckInButton


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates attendance action button.
- Allows employees to:
    ✔ Clock In
    ✔ Clock Out
    ✔ View completed workday message

==================================================
2. PROPS USED
==================================================

todayRecord
-------------
Today's attendance record.

onAction
---------
Callback after attendance action.

==================================================
3. STATE VARIABLES
==================================================

loading
--------
Controls loading spinner state.

==================================================
4. ATTENDANCE FLOW
==================================================

User Clicks Button
        ↓
Loading Starts
        ↓
setTimeout Simulates API
        ↓
Loading Stops
        ↓
onAction() Executes

==================================================
5. CONDITIONAL RENDERING
==================================================

A. WORKDAY COMPLETED
---------------------
If:
todayRecord?.checkOut

Displays:
-----------
✔ Completion message
✔ No action button

B. CLOCK IN / CLOCK OUT
------------------------
Depends on check-in status.

==================================================
6. CHECK-IN STATUS
==================================================

const isCheckIn = !!todayRecord?.checkIn

Meaning:
---------
true  → Already checked in
false → Not checked in

==================================================
7. DYNAMIC BUTTON STATES
==================================================

Clock In:
----------
✔ Indigo gradient
✔ Login icon
✔ "Start your work day"

Clock Out:
-----------
✔ Dark gradient
✔ Logout icon
✔ "Click to end your shift"

Loading:
---------
✔ Spinner icon
✔ "Proceeding..."

==================================================
8. ICONS USED
==================================================

LogInIcon
----------
Shown before check-in.

LogOutIcon
-----------
Shown after check-in.

Loader2Icon
-------------
Shown during loading.

==================================================
9. IMPORTANT FIXES
==================================================

A. INVALID CLASS FIX
---------------------
Current:
--------
z-1

Correct:
--------
z-10

B. CHECK-IN PROPERTY FIX
-------------------------
Current:
--------
todayRecord?.isCheckIn

Better:
-------
todayRecord?.checkIn

==================================================
10. STYLING FEATURES
==================================================

✔ Gradient background
✔ Rounded corners
✔ Dynamic colors
✔ Loading animation
✔ Floating positioning

==================================================
11. COMPONENT FLOW
==================================================

Component Loads
        ↓
Check Attendance Status
        ↓
If Checked Out:
    Show completion message

Else:
    Show action button
        ↓
User Clicks Button
        ↓
Loading Animation
        ↓
Attendance Action Completes

==================================================
12. UI STRUCTURE
==================================================

-----------------------------------
| [Icon]     Clock In             |
|            Start your work day  |
-----------------------------------

OR

-----------------------------------
| Work Day Completed              |
| Great job! See you tomorrow     |
-----------------------------------

==================================================
13. FINAL OUTPUT
==================================================

✔ Clock In Button
✔ Clock Out Button
✔ Loading Spinner
✔ Completion Message
✔ Dynamic Styling
✔ Attendance Interaction
✔ Smooth UI Experience
✔ Responsive Floating Button

==================================================
*/