// Import React library
import React from 'react'

// Import helper functions
import {
  getDayTypeDisplay,
  getWorkingHoursDisplay
} from '../../assets/assets'

// Import format function from date-fns
import { format } from 'date-fns'

// AttendanceHistory component
// Props:
// history → attendance records array
const AttendanceHistory = ({ history }) => {

  return (

    /*
      Main card container
    */
    <div className='card overflow-hidden'>

      {/* ==================================================
          HEADER SECTION
      ================================================== */}

      <div className='px-6 py-4 border-b border-slate-100'>

        {/* Table title */}
        <h3 className='font-semibold text-slate-900'>

          Recent Activity

        </h3>

      </div>

      {/* ==================================================
          TABLE CONTAINER
      ================================================== */}

      {/*
        overflow-x-auto
        Enables horizontal scrolling on small screens
      */}
      <div className='overflow-x-auto'>

        {/* Attendance table */}
        <table className='table-modern'>

          {/* ==================================================
              TABLE HEADER
          ================================================== */}

          <thead>

            <tr>

              <th className='px-6 py-5'>
                Date
              </th>

              <th className='px-6 py-5'>
                Check In
              </th>

              <th className='px-6 py-5'>
                Check Out
              </th>

              <th className='px-6 py-5'>
                Working Hours
              </th>

              {/* ==================================================
                  TYPO FIX:
                  "FDay Type" → "Day Type"
              ================================================== */}

              <th className='px-6 py-5'>
                Day Type
              </th>

              <th className='px-6 py-5'>
                Status
              </th>

            </tr>

          </thead>

          {/* ==================================================
              TABLE BODY
          ================================================== */}

          <tbody>

            {/* ==================================================
                EMPTY STATE
            ================================================== */}

            {history.length === 0 ? (

              <tr>

                <td
                  colSpan={6}

                  className='
                    text-center
                    py-12
                    text-slate-400
                  '
                >

                  No records found

                </td>

              </tr>

            ) : (

              /*
                Loop through attendance records
              */
              history.map((record) => {

                /*
                  Get day type info

                  Example:
                  - Weekend
                  - Holiday
                  - Working Day
                */
                const dayType =
                  getDayTypeDisplay(record)

                return (

                  <tr
                    key={record._id || record.id}
                  >

                    {/* ==================================================
                        DATE COLUMN
                    ================================================== */}

                    <td
                      className='
                        px-6 py-4
                        font-medium
                        text-slate-900
                      '
                    >

                      {/*
                        Format date:
                        Example:
                        Jan 15, 2026
                      */}
                      {
                        format(
                          new Date(record.date),
                          "MMM dd, yyyy"
                        )
                      }

                    </td>

                    {/* ==================================================
                        CHECK IN COLUMN
                    ================================================== */}

                    <td
                      className='
                        px-6 py-4
                        font-medium
                        text-slate-600
                      '
                    >

                      {
                        record.checkIn

                          /*
                            Format check-in time
                          */
                          ? format(
                              new Date(record.checkIn),
                              "hh:mm a"
                            )

                          /*
                            If no check-in
                          */
                          : "_"
                      }

                    </td>

                    {/* ==================================================
                        CHECK OUT COLUMN
                    ================================================== */}

                    <td
                      className='
                        px-6 py-4
                        font-medium
                        text-slate-600
                      '
                    >

                      {
                        record.checkOut

                          /*
                            Format check-out time
                          */
                          ? format(
                              new Date(record.checkOut),
                              "hh:mm a"
                            )

                          /*
                            If no check-out
                          */
                          : "_"
                      }

                    </td>

                    {/* ==================================================
                        WORKING HOURS COLUMN
                    ================================================== */}

                    <td
                      className='
                        px-6 py-4
                        font-medium
                        text-slate-600
                      '
                    >

                      {/*
                        Display calculated working hours
                      */}
                      {
                        getWorkingHoursDisplay(record)
                      }

                    </td>

                    {/* ==================================================
                        DAY TYPE COLUMN
                    ================================================== */}

                    <td className='px-6 py-4'>

                      {
                        dayType.label !== "-"

                          ? (

                            /*
                              Dynamic badge
                            */
                            <span
                              className={`
                                badge
                                ${dayType.className}
                              `}
                            >

                              {dayType.label}

                            </span>

                          )

                          : "-"
                      }

                    </td>

                    {/* ==================================================
                        STATUS COLUMN
                    ================================================== */}

                    <td className='px-6 py-4'>

                      <span
                        className={`
                          badge

                          ${
                            record.status === "PRESENT"

                              ? "badge-success"

                              : record.status === "LATE"

                              ? "badge-warning"

                              : "badge-danger"
                          }
                        `}
                      >

                        {record.status}

                      </span>

                    </td>

                  </tr>
                )
              })
            )}

          </tbody>

        </table>

      </div>
    </div>
  )
}

// Export component
export default AttendanceHistory


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays employee attendance history.
- Shows:
    ✔ Attendance dates
    ✔ Check-in time
    ✔ Check-out time
    ✔ Working hours
    ✔ Day type
    ✔ Attendance status

==================================================
2. PROPS USED
==================================================

history
---------
Array of attendance records.

Example:
---------
[
  {
    date,
    checkIn,
    checkOut,
    status
  }
]

==================================================
3. TABLE STRUCTURE
==================================================

Columns:
---------
✔ Date
✔ Check In
✔ Check Out
✔ Working Hours
✔ Day Type
✔ Status

==================================================
4. CONDITIONAL RENDERING
==================================================

A. EMPTY STATE
---------------
If history.length === 0

Displays:
-----------
"No records found"

B. RECORDS TABLE
-----------------
If records exist:
- map() generates rows dynamically.

==================================================
5. map() FUNCTION
==================================================

history.map((record)=>...)

Purpose:
---------
- Loops through attendance records.
- Creates table rows dynamically.

==================================================
6. DATE FORMATTING
==================================================

format(new Date(record.date), "MMM dd, yyyy")

Example:
---------
Jan 15, 2026

==================================================
7. TIME FORMATTING
==================================================

format(new Date(record.checkIn), "hh:mm a")

Example:
---------
09:30 AM

==================================================
8. OPTIONAL DISPLAY LOGIC
==================================================

record.checkIn ? time : "_"

Purpose:
---------
- Displays underscore if value missing.

==================================================
9. DAY TYPE DISPLAY
==================================================

getDayTypeDisplay(record)

Returns:
---------
✔ label
✔ className

Examples:
----------
- Weekend
- Holiday
- Working Day

==================================================
10. STATUS BADGES
==================================================

PRESENT → badge-success
LATE    → badge-warning
OTHER   → badge-danger

==================================================
11. DYNAMIC CLASSES
==================================================

className={`badge ${dayType.className}`}

Purpose:
---------
- Applies dynamic styling.

==================================================
12. RESPONSIVE DESIGN
==================================================

overflow-x-auto

Purpose:
---------
- Enables horizontal scroll on small screens.

==================================================
13. IMPORTANT TYPO FIX
==================================================

Current:
--------
FDay Type

Correct:
--------
Day Type

==================================================
14. COMPONENT FLOW
==================================================

AttendanceHistory Loads
        ↓
history Prop Received
        ↓
Check if Empty
        ↓
If Empty:
    Show "No records found"

Else:
    map() Generates Rows
        ↓
Table Displays Records

==================================================
15. TABLE STRUCTURE
==================================================

-----------------------------------------------------
| Date | In | Out | Hours | Day Type | Status      |
-----------------------------------------------------
| Jan 5|9 AM|6 PM | 8 hrs | Working  | PRESENT     |
-----------------------------------------------------

==================================================
16. FINAL OUTPUT
==================================================

✔ Attendance History Table
✔ Dynamic Attendance Rows
✔ Date Formatting
✔ Time Formatting
✔ Status Badges
✔ Day Type Badges
✔ Empty State Message
✔ Responsive Table Layout

==================================================
*/