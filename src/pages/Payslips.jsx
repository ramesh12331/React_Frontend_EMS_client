// Import React hooks
import {
  useCallback,
  useEffect,
  useState
} from "react"

// Import dummy data
import {
  dummyEmployeeData,
  dummyPayslipData
} from "../assets/assets";

// Import loading component
import Loading from "../components/Loading";

// Import payslip components
import PaySlipList
from "../components/payslip/PaySlipList";

import GeneratePayslipForm
from "../components/payslip/GeneratePayslipForm";

// Payslips page component
const Payslips = () => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  /*
    Stores payslip records
  */
  const [payslips, setPayslips] = useState([])

  /*
    Stores employee list
  */
  const [employees, setEmployees] = useState([])

  /*
    Controls loading spinner
  */
  const [loading, setLoading] = useState(true);

  /*
    Determines admin view
  */
  const isAdmin = true;

  /* ==================================================
     FETCH PAYSLIPS
  ================================================== */

  /*
    useCallback memoizes function
    to prevent unnecessary recreation.
  */
  const fetchPayslips = useCallback(async () => {

    // Set payslip data
    setPayslips(dummyPayslipData)

    /*
      Simulate API delay
    */
    setTimeout(() => {

      // Stop loading
      setLoading(false)

    }, 1000)

  }, [])

  /* ==================================================
     LOAD PAYSLIPS ON COMPONENT MOUNT
  ================================================== */

  useEffect(() => {

    fetchPayslips();

  }, [fetchPayslips])

  /* ==================================================
     LOAD EMPLOYEE LIST
  ================================================== */

  useEffect(() => {

    /*
      Only admins can generate payslips,
      so employees are loaded only for admins.
    */
    if (isAdmin)

      setEmployees(dummyEmployeeData)

  }, [isAdmin])

  /* ==================================================
     LOADING STATE
  ================================================== */

  if (loading)

    return <Loading />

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

            Payslips

          </h1>

          <p className='page-subtitle'>

            {
              isAdmin

                ? "Generate and manage employee payslips"

                : "Your payslip history"
            }

          </p>

        </div>

        {/* ==================================================
            GENERATE PAYSLIP BUTTON / MODAL
        ================================================== */}

        {
          isAdmin && (

            <GeneratePayslipForm

              /*
                Pass employee list
              */
              employees={employees}

              /*
                Refresh payslip list
                after generation
              */
              onSuccess={fetchPayslips}
            />
          )
        }

      </div>

      {/* ==================================================
          PAYSLIP LIST TABLE
      ================================================== */}

      <PaySlipList

        /*
          Payslip records
        */
        payslips={payslips}

        /*
          Admin controls
        */
        isAdmin={isAdmin}
      />

    </div>
  )
}

// Export component
export default Payslips


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Main payslip management page.
- Allows admins/employees to:
    ✔ View payslips
    ✔ Generate payslips
    ✔ Manage payroll records

==================================================
2. STATE VARIABLES
==================================================

payslips
----------
Stores payslip records.

employees
-----------
Stores employee list.

loading
---------
Controls loading spinner.

isAdmin
---------
Determines admin/employee view.

==================================================
3. DATA FETCHING
==================================================

fetchPayslips()

Purpose:
---------
✔ Loads payslip records
✔ Simulates API request
✔ Stops loading after delay

==================================================
4. IMPORTANT FIX
==================================================

Current:
--------
fetchPlayslips

Problem:
---------
Typo in function name.

Correct:
--------
fetchPayslips

==================================================
5. useCallback()
==================================================

Purpose:
---------
- Prevents unnecessary recreation
  of fetchPayslips function.

==================================================
6. useEffect()
==================================================

A. PAYSLIP LOADING
-------------------
Loads payslip data on mount.

B. EMPLOYEE LOADING
--------------------
Loads employee list only for admins.

==================================================
7. CONDITIONAL RENDERING
==================================================

A. LOADING STATE
-----------------
Displays loading spinner.

B. ADMIN VIEW
--------------
✔ Generate payslip form
✔ Manage employee payslips

C. EMPLOYEE VIEW
-----------------
✔ View personal payslips only

==================================================
8. COMPONENTS USED
==================================================

A. Loading
-----------
Displays loading spinner.

B. GeneratePayslipForm
-----------------------
Handles payslip generation.

C. PaySlipList
---------------
Displays payslip records.

==================================================
9. GENERATE PAYSLIP FLOW
==================================================

Admin Clicks Generate
        ↓
GeneratePayslipForm Opens
        ↓
Payslip Created
        ↓
fetchPayslips() Refreshes Data

==================================================
10. RESPONSIVE DESIGN
==================================================

✔ Responsive header
✔ Flexible layouts
✔ Mobile-friendly spacing
✔ Animated transitions

==================================================
11. PAGE STRUCTURE
==================================================

-----------------------------------
| Payslips                        |
| Generate and manage payslips    |
-----------------------------------
| Generate Payslip Button         |
-----------------------------------
| Payslip List Table              |
-----------------------------------

==================================================
12. COMPONENT FLOW
==================================================

Payslips Page Loads
        ↓
fetchPayslips() Executes
        ↓
Loading Spinner Appears
        ↓
Payslip Data Loaded
        ↓
Employee Data Loaded (Admin)
        ↓
Payslip Table Displays

==================================================
13. TAILWIND FEATURES USED
==================================================

animate-fade-in      → Smooth page animation
flex                 → Flexible layout
gap-4                → Spacing
sm:flex-row          → Responsive layout

==================================================
14. FINAL OUTPUT
==================================================

✔ Payslip Dashboard
✔ Loading Spinner
✔ Payslip Table
✔ Generate Payslip Modal
✔ Employee Payroll Management
✔ Responsive Layout
✔ Dynamic Payslip Data
✔ Smooth UI Animation

==================================================
*/