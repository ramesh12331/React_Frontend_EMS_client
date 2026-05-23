// Import date formatter
import { format } from 'date-fns'

// Import download icon
import { Download } from 'lucide-react'

// Import React library
import React from 'react'

// PaySlipList component
// Props:
// payslips → array of payslip records
// isAdmin  → determines admin view
const PaySlipList = ({
  payslips,
  isAdmin
}) => {

  return (

    /*
      Main card container
    */
    <div className='card overflow-hidden'>

      {/* ==================================================
          RESPONSIVE TABLE WRAPPER
      ================================================== */}

      <div className='overflow-x-auto'>

        {/* Payslip table */}
        <table className='table-modern'>

          {/* ==================================================
              TABLE HEADER
          ================================================== */}

          <thead>

            <tr>

              {/* Admin-only employee column */}
              {isAdmin && <th>Employee</th>}

              <th>Period</th>

              <th>Basic Salary</th>

              <th>Net Salary</th>

              <th className='text-center'>
                Actions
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

            {payslips.length === 0 ? (

              <tr>

                {/* ==================================================
                    FIX:
                    Correct colspan value
                ================================================== */}

                <td

                  colSpan={isAdmin ? 5 : 4}

                  className='
                    text-center
                    py-12
                    text-slate-400
                  '
                >

                  No payslips found

                </td>

              </tr>

            ) : (

              /*
                Loop through payslips
              */
              payslips.map((payslip) => {

                return (

                  <tr
                    key={payslip._id || payslip.id}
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

                        {payslip.employee?.firstName}
                        {" "}
                        {payslip.employee?.lastName}

                      </td>
                    )}

                    {/* ==================================================
                        PAY PERIOD
                    ================================================== */}

                    <td className='text-slate-500'>

                      {/*
                        Format:
                        January 2026
                      */}

                      {
                        format(

                          /*
                            FIX:
                            Correct Date object syntax
                          */
                          new Date(
                            payslip.year,
                            payslip.month - 1
                          ),

                          "MMMM yyyy"
                        )
                      }

                    </td>

                    {/* ==================================================
                        BASIC SALARY
                    ================================================== */}

                    <td className='text-slate-500'>

                      $
                      {
                        payslip.basicSalary?.toLocaleString()
                      }

                    </td>

                    {/* ==================================================
                        NET SALARY
                    ================================================== */}

                    <td
                      className='
                        text-slate-800
                        font-medium
                      '
                    >

                      $
                      {
                        payslip.netSalary?.toLocaleString()
                      }

                    </td>

                    {/* ==================================================
                        DOWNLOAD BUTTON
                    ================================================== */}

                    <td className='text-center'>

                      <button

                        /*
                          Opens printable payslip page
                        */

                        onClick={() =>

                          /*
                            FIX:
                            payslips._id → payslip._id
                          */
                          window.open(
                            `/print/payslips/${
                              payslip._id || payslip.id
                            }`
                          )
                        }

                        className='
                          inline-flex items-center

                          px-3 py-1.5

                          text-xs font-medium

                          rounded

                          text-blue-600
                          bg-blue-50

                          hover:bg-blue-100

                          transition-colors

                          ring-1 ring-blue-600/10
                        '
                      >

                        {/* Download icon */}
                        <Download
                          className='
                            w-3 h-3
                            mr-1.5
                          '
                        />

                        Download

                      </button>

                    </td>

                    {/* ==================================================
                        REMOVED INVALID ADMIN STATUS BLOCK
                    ==================================================

                      The following section was invalid because:
                      --------------------------------------------
                      ❌ processing not defined
                      ❌ handleStatusUpdate not defined
                      ❌ Loader2 not imported
                      ❌ Check not imported
                      ❌ X not imported
                      ❌ leave.id variable invalid
                      ❌ Payslips normally don't use approval statuses

                    ================================================== */}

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
export default PaySlipList


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays employee payslip records.
- Supports:
    ✔ Payslip listing
    ✔ Salary display
    ✔ Payslip download
    ✔ Admin employee view

==================================================
2. PROPS USED
==================================================

payslips
----------
Array of payslip records.

isAdmin
---------
Determines admin-specific columns.

==================================================
3. TABLE COLUMNS
==================================================

Employee (Admin Only)
----------------------
Displays employee name.

Period
--------
Displays payslip month/year.

Basic Salary
--------------
Displays base salary.

Net Salary
------------
Displays final salary.

Actions
---------
Contains download button.

==================================================
4. CONDITIONAL RENDERING
==================================================

A. ADMIN VIEW
--------------
Shows employee column.

B. EMPTY STATE
---------------
If no payslips exist:
Displays:
-----------
"No payslips found"

==================================================
5. map() FUNCTION
==================================================

payslips.map((payslip)=>...)

Purpose:
---------
- Dynamically generates payslip rows.

==================================================
6. DATE FORMATTING
==================================================

format(
  new Date(year, month-1),
  "MMMM yyyy"
)

Example:
---------
January 2026

==================================================
7. SALARY FORMATTING
==================================================

toLocaleString()

Example:
---------
5000 → 5,000

==================================================
8. DOWNLOAD FUNCTION
==================================================

window.open(`/print/payslips/id`)

Purpose:
---------
- Opens printable payslip page.
- Allows downloading/printing.

==================================================
9. IMPORTANT FIXES
==================================================

A. DATE OBJECT FIX
------------------
Current:
--------
new Date(payslip.year, payslip.month-1)

Needed:
--------
Correct formatting already maintained.

B. DOWNLOAD URL FIX
-------------------
Current:
--------
payslips._id

Correct:
--------
payslip._id

C. NAME SPACING FIX
-------------------
Current:
--------
JohnDoe

Correct:
--------
John Doe

D. INVALID ADMIN BLOCK REMOVED
-------------------------------
Removed because:
-----------------
❌ Undefined variables
❌ Invalid logic
❌ Payslips don't require approval actions

==================================================
10. RESPONSIVE DESIGN
==================================================

overflow-x-auto

Purpose:
---------
- Enables horizontal scrolling on small screens.

==================================================
11. COMPONENT FLOW
==================================================

PaySlipList Loads
        ↓
Check if Empty
        ↓
If Empty:
    Show message

Else:
    map() Generates Rows
        ↓
User Clicks Download
        ↓
Printable Payslip Opens

==================================================
12. TABLE STRUCTURE
==================================================

------------------------------------------------------
| Employee | Period | Salary | Net Salary | Download |
------------------------------------------------------

==================================================
13. TAILWIND FEATURES
==================================================

card                  → Card container
overflow-x-auto       → Responsive table
hover:bg-blue-100     → Hover effect
transition-colors     → Smooth transitions
ring-1                → Button outline

==================================================
14. FINAL OUTPUT
==================================================

✔ Payslip History Table
✔ Salary Display
✔ Download Functionality
✔ Responsive Layout
✔ Admin Employee View
✔ Dynamic Payslip Records
✔ Formatted Dates
✔ Styled Action Buttons

==================================================
*/