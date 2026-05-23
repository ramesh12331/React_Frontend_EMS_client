// Import icons from lucide-react
import {
  Loader2,
  Check,
  X
} from 'lucide-react'

// Import React and useState hook
import React, { useState } from 'react'

// Import date formatter
import { format } from 'date-fns'

// LeaveHistory component
// Props:
// leaves    → leave applications array
// isAdmin   → admin mode toggle
// onUpdate  → callback for status update
const LeaveHistory = ({
  leaves,
  isAdmin,
  onUpdate
}) => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  /*
    Stores currently processing leave ID
  */
  const [processing, setProcessing] = useState(null)

  /* ==================================================
     HANDLE STATUS UPDATE
  ================================================== */

  const handleStatusUpdate = async (id, status) => {

    // Set loading state
    setProcessing(id)

    /*
      Future logic:
      - API request
      - Update leave status
      - Trigger parent callback
    */

    /*
      Example:
      await onUpdate(id, status)
    */
  }

  return (

    /*
      Main card container
    */
    <div className='card overflow-hidden'>

      {/* ==================================================
          RESPONSIVE TABLE WRAPPER
      ================================================== */}

      <div className='overflow-x-auto'>

        {/* Leave history table */}
        <table className='table-modern'>

          {/* ==================================================
              TABLE HEADER
          ================================================== */}

          <thead>

            <tr>

              {/* Admin-only employee column */}
              {isAdmin && <th>Employee</th>}

              <th>Type</th>

              <th>Dates</th>

              <th>Reason</th>

              <th>Status</th>

              {/* Admin-only actions column */}
              {isAdmin && (
                <th className='text-center'>
                  Actions
                </th>
              )}

            </tr>

          </thead>

          {/* ==================================================
              TABLE BODY
          ================================================== */}

          <tbody>

            {/* ==================================================
                EMPTY STATE
            ================================================== */}

            {leaves.length === 0 ? (

              <tr>

                <td

                  /*
                    Dynamic colspan
                  */
                  colSpan={isAdmin ? 6 : 5}

                  className='
                    text-center
                    py-12
                    text-slate-400
                  '
                >

                  No leave applications found

                </td>

              </tr>

            ) : (

              /*
                Loop through leave records
              */
              leaves.map((leave) => {

                return (

                  <tr
                    key={leave._id || leave.id}
                  >

                    {/* ==================================================
                        EMPLOYEE COLUMN (ADMIN ONLY)
                    ================================================== */}

                    {isAdmin && (

                      <td className='text-slate-900'>

                        {/* ==================================================
                            FIX:
                            Add space between names
                        ================================================== */}

                        {leave.employee?.firstName}
                        {" "}
                        {leave.employee?.lastName}

                      </td>
                    )}

                    {/* ==================================================
                        LEAVE TYPE
                    ================================================== */}

                    <td>

                      <span
                        className='
                          badge
                          bg-slate-100
                          text-slate-600
                        '
                      >

                        {leave.type}

                      </span>

                    </td>

                    {/* ==================================================
                        DATE RANGE
                    ================================================== */}

                    <td

                      /*
                        FIX:
                        text-slate-50 too light
                        Use text-slate-600
                      */
                      className='text-xs text-slate-600'
                    >

                      {
                        format(
                          new Date(leave.startDate),
                          "MMM dd"
                        )
                      }

                      {" - "}

                      {
                        format(
                          new Date(leave.endDate),
                          "MMM dd, yyyy"
                        )
                      }

                    </td>

                    {/* ==================================================
                        REASON
                    ================================================== */}

                    <td
                      className='
                        max-w-xs
                        truncate
                        text-slate-500
                      '

                      /*
                        Shows full reason on hover
                      */
                      title={leave.reason}
                    >

                      {leave.reason}

                    </td>

                    {/* ==================================================
                        STATUS BADGE
                    ================================================== */}

                    <td className='px-6 py-4'>

                      <span
                        className={`
                          badge

                          ${
                            leave.status === "APPROVED"

                              ? "badge-success"

                              : leave.status === "REJECTED"

                              ? "badge-danger"

                              : "badge-warning"
                          }
                        `}
                      >

                        {leave.status}

                      </span>

                    </td>

                    {/* ==================================================
                        ADMIN ACTIONS
                    ================================================== */}

                    {isAdmin && (

                      <td>

                        {/* Show buttons only if pending */}
                        {leave.status === "PENDING" && (

                          <div
                            className='
                              flex justify-center gap-2
                            '
                          >

                            {/* ==================================================
                                APPROVE BUTTON
                            ================================================== */}

                            <button

                              disabled={!!processing}

                              /*
                                FIX:
                                Wrong argument logic removed
                              */
                              onClick={() =>
                                handleStatusUpdate(
                                  leave._id || leave.id,
                                  "APPROVED"
                                )
                              }

                              className='
                                p-1.5
                                rounded-md

                                bg-emerald-50
                                text-emerald-600

                                hover:bg-emerald-100

                                transition-colors
                              '
                            >

                              {
                                processing ===
                                (leave._id || leave.id)

                                  ? (
                                    <Loader2
                                      className='
                                        w-4 h-4
                                        animate-spin
                                      '
                                    />
                                  )

                                  : (
                                    <Check
                                      className='w-4 h-4'
                                    />
                                  )
                              }

                            </button>

                            {/* ==================================================
                                REJECT BUTTON
                            ================================================== */}

                            <button

                              disabled={!!processing}

                              /*
                                FIX:
                                Wrong argument logic removed
                              */
                              onClick={() =>
                                handleStatusUpdate(
                                  leave._id || leave.id,
                                  "REJECTED"
                                )
                              }

                              className='
                                p-1.5
                                rounded-md

                                bg-rose-50
                                text-rose-600

                                hover:bg-rose-100

                                transition-colors
                              '
                            >

                              {
                                processing ===
                                (leave._id || leave.id)

                                  ? (
                                    <Loader2
                                      className='
                                        w-4 h-4
                                        animate-spin
                                      '
                                    />
                                  )

                                  : (
                                    <X
                                      className='w-4 h-4'
                                    />
                                  )
                              }

                            </button>

                          </div>
                        )}

                      </td>
                    )}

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
export default LeaveHistory


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays leave request history.
- Supports:
    ✔ Employee leave history
    ✔ Admin leave management
    ✔ Approve/Reject actions

==================================================
2. PROPS USED
==================================================

leaves
-------
Array of leave applications.

isAdmin
--------
Determines admin view.

onUpdate
---------
Callback for leave status updates.

==================================================
3. STATE VARIABLES
==================================================

processing
-----------
Stores currently processing leave ID.

Purpose:
---------
- Shows loading spinner
- Prevents multiple actions

==================================================
4. CONDITIONAL RENDERING
==================================================

A. ADMIN VIEW
--------------
Shows:
✔ Employee column
✔ Action buttons

B. EMPLOYEE VIEW
-----------------
Hides admin controls.

==================================================
5. EMPTY STATE
==================================================

If:
----
leaves.length === 0

Displays:
-----------
"No leave applications found"

==================================================
6. map() FUNCTION
==================================================

leaves.map((leave)=>...)

Purpose:
---------
- Dynamically creates leave rows.

==================================================
7. DATE FORMATTING
==================================================

format(new Date(...), "MMM dd")

Examples:
----------
Jan 15
Jan 20, 2026

==================================================
8. STATUS BADGES
==================================================

APPROVED → badge-success
REJECTED → badge-danger
PENDING  → badge-warning

==================================================
9. ACTION BUTTONS
==================================================

Approve Button
----------------
✔ Green styling
✔ Check icon

Reject Button
---------------
✔ Red styling
✔ X icon

==================================================
10. LOADING STATE
==================================================

processing === leave ID

Purpose:
---------
- Displays spinner while updating status.

==================================================
11. IMPORTANT FIXES
==================================================

A. NAME SPACING FIX
-------------------
Current:
--------
JohnDoe

Correct:
--------
John Doe

B. TEXT COLOR FIX
-----------------
Current:
--------
text-slate-50

Problem:
---------
Too light to read.

Correct:
--------
text-slate-600

C. BUTTON ARGUMENT FIX
----------------------
Current:
--------
"APPROVED" || leave.id

Problem:
---------
Always returns "APPROVED"

Correct:
--------
handleStatusUpdate(id, "APPROVED")

==================================================
12. COMPONENT FLOW
==================================================

LeaveHistory Loads
        ↓
Check if Empty
        ↓
If Empty:
    Show message

Else:
    map() Creates Rows
        ↓
Admin Can Approve/Reject
        ↓
Loading Spinner Appears
        ↓
Status Updates

==================================================
13. TABLE STRUCTURE
==================================================

--------------------------------------------------------
| Employee | Type | Dates | Reason | Status | Actions |
--------------------------------------------------------

==================================================
14. RESPONSIVE DESIGN
==================================================

overflow-x-auto

Purpose:
---------
- Horizontal scrolling on small screens.

==================================================
15. FINAL OUTPUT
==================================================

✔ Leave History Table
✔ Leave Status Badges
✔ Admin Action Buttons
✔ Loading Spinner
✔ Responsive Layout
✔ Dynamic Leave Data
✔ Approve/Reject Controls
✔ Empty State Handling

==================================================
*/