// Import icons from lucide-react
import {
  Loader2,
  Plus,
  X
} from 'lucide-react'

// Import React and useState hook
import React, { useState } from 'react'

// GeneratePayslipForm component
// Props:
// employees → list of employees
// onSuccess → callback after successful payslip generation
const GeneratePayslipForm = ({
  employees,
  onSuccess
}) => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Controls modal visibility
  const [isOpen, setIsOpen] = useState(false)

  // Controls loading spinner
  const [loading, setLoading] = useState(false)

  /* ==================================================
     CLOSED STATE
  ================================================== */

  /*
    If modal is closed:
    show only Generate Payslip button
  */
  if (!isOpen)

    return (

      <button

        onClick={() => setIsOpen(true)}

        className='
          btn-primary
          flex items-center gap-2
        '
      >

        {/* Plus icon */}
        <Plus className='w-4 h-4'/>

        Generate Payslip

      </button>
    )

  /* ==================================================
     FORM SUBMIT FUNCTION
  ================================================== */

  const handleSubmit = async (e) => {

    /*
      Prevent page refresh
    */
    e.preventDefault()

    // Start loading
    setLoading(true)

    /*
      Future logic:
      - Collect form data
      - Generate payslip
      - API request
      - Save payslip
      - Trigger success callback
    */

    /*
      Example:
      ----------------------
      const formData = new FormData(e.target)

      await createPayslip(formData)

      onSuccess()
      ----------------------
    */

    // Simulate request delay
    setTimeout(() => {

      // Stop loading
      setLoading(false)

      // Close modal
      setIsOpen(false)

      // Execute callback if provided
      onSuccess?.()

    }, 1000)
  }

  return (

    /*
      Modal overlay
    */
    <div
      className='
        fixed inset-0

        bg-black/40
        backdrop-blur-sm

        flex items-center justify-center

        z-50
        p-4
      '
    >

      {/* ==================================================
          MODAL CONTAINER
      ================================================== */}

      <div
        className='
          card
          max-w-lg
          w-full

          p-6

          animate-slide-up
        '
      >

        {/* ==================================================
            HEADER SECTION
        ================================================== */}

        <div
          className='
            flex justify-between items-center
            mb-6
          '
        >

          {/* Modal title */}
          <h3
            className='
              text-lg
              font-bold
              text-slate-900
            '
          >

            Generate Monthly Payslip

          </h3>

          {/* Close button */}
          <button

            onClick={() => setIsOpen(false)}

            className='
              text-slate-400
              hover:text-slate-600
              p-1
            '
          >

            <X size={20}/>

          </button>

        </div>

        {/* ==================================================
            FORM SECTION
        ================================================== */}

        <form
          onSubmit={handleSubmit}

          className='space-y-4'
        >

          {/* ==================================================
              EMPLOYEE SELECT
          ================================================== */}

          <div>

            <label
              className='
                block
                text-sm
                font-medium
                text-slate-700
                mb-2
              '
            >

              Employee

            </label>

            {/* Employee dropdown */}
            <select
              name="employeeId"
              required
            >

              {employees.map((e) => (

                <option
                  key={e.id}
                  value={e.id}
                >

                  {e.firstName}
                  {" "}
                  {e.lastName}
                  {" "}
                  ({e.position})

                </option>
              ))}

            </select>

          </div>

          {/* ==================================================
              MONTH & YEAR
          ================================================== */}

          <div
            className='
              grid grid-cols-2
              gap-4
            '
          >

            {/* ================= MONTH ================= */}

            <div>

              <label
                className='
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                '
              >

                Month

              </label>

              <select
                name="month"

                /*
                  FIX:
                  Remove unnecessary id=""
                */
                required
              >

                {/*
                  Generate months 1-12
                */}
                {
                  Array.from(
                    { length: 12 },
                    (_, i) => i + 1
                  ).map((m) => (

                    <option
                      key={m}
                      value={m}
                    >

                      {m}

                    </option>
                  ))
                }

              </select>

            </div>

            {/* ================= YEAR ================= */}

            <div>

              <label
                className='
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                '
              >

                Year

              </label>

              <input

                type="number"

                name='year'

                required

                /*
                  Default current year
                */
                defaultValue={
                  new Date().getFullYear()
                }
              />

            </div>

          </div>

          {/* ==================================================
              BASIC SALARY
          ================================================== */}

          <div>

            <label
              className='
                block
                text-sm
                font-medium
                text-slate-700
                mb-2
              '
            >

              Basic Salary

            </label>

            <input

              type="number"

              name='basicSalary'

              required

              placeholder='5000'

              min="0"

            />

          </div>

          {/* ==================================================
              ALLOWANCES & DEDUCTIONS
          ================================================== */}

          <div
            className='
              grid grid-cols-2
              gap-4
            '
          >

            {/* ================= ALLOWANCES ================= */}

            <div>

              <label
                className='
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                '
              >

                Allowances

              </label>

              <input

                type="number"

                name='allowances'

                defaultValue="0"

                min="0"

              />

            </div>

            {/* ================= DEDUCTIONS ================= */}

            <div>

              <label
                className='
                  block
                  text-sm
                  font-medium
                  text-slate-700
                  mb-2
                '
              >

                Deductions

              </label>

              <input

                type="number"

                name='deductions'

                defaultValue="0"

                min="0"

              />

            </div>

          </div>

          {/* ==================================================
              ACTION BUTTONS
          ================================================== */}

          <div
            className='
              flex justify-end
              gap-3
              pt-2
            '
          >

            {/* ================= CANCEL BUTTON ================= */}

            <button

              onClick={() => setIsOpen(false)}

              type='button'

              className='btn-secondary'
            >

              Cancel

            </button>

            {/* ================= SUBMIT BUTTON ================= */}

            <button

              disabled={loading}

              type='submit'

              className='
                btn-primary
                flex items-center
              '
            >

              {/* Loading spinner */}
              {
                loading && (

                  <Loader2
                    className='
                      w-4 h-4
                      mr-2
                      animate-spin
                    '
                  />
                )
              }

              {/* Button text */}
              {
                loading
                  ? "Generating..."
                  : "Generate"
              }

            </button>

          </div>

        </form>

      </div>
    </div>
  )
}

// Export component
export default GeneratePayslipForm


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates payslip generation modal.
- Allows admins to:
    ✔ Select employee
    ✔ Select month/year
    ✔ Enter salary details
    ✔ Generate payslip

==================================================
2. PROPS USED
==================================================

employees
-----------
List of employees.

onSuccess
-----------
Callback after successful generation.

==================================================
3. STATE VARIABLES
==================================================

isOpen
--------
Controls modal visibility.

loading
---------
Controls loading spinner state.

==================================================
4. CONDITIONAL RENDERING
==================================================

if (!isOpen)

Displays:
-----------
✔ Generate Payslip button only

Else:
------
✔ Full modal form

==================================================
5. FORM FIELDS
==================================================

✔ Employee Dropdown
✔ Month
✔ Year
✔ Basic Salary
✔ Allowances
✔ Deductions

==================================================
6. EMPLOYEE DROPDOWN
==================================================

employees.map((e)=>...)

Purpose:
---------
- Dynamically generates employee options.

==================================================
7. MONTH GENERATION
==================================================

Array.from({length:12}, (_,i)=>i+1)

Purpose:
---------
- Generates months 1–12 dynamically.

==================================================
8. LOADING STATE
==================================================

loading
  ? Spinner
  : Generate Button Text

Purpose:
---------
- Shows progress during generation.

==================================================
9. ACTION BUTTONS
==================================================

A. Cancel Button
-----------------
- Closes modal.

B. Generate Button
-------------------
- Submits form.
- Starts loading state.

==================================================
10. IMPORTANT FIXES
==================================================

A. MISSING preventDefault()
----------------------------
Added:
--------
e.preventDefault()

B. UNUSED id ATTRIBUTE
----------------------
Removed:
--------
id=""

C. LOADING UX IMPROVEMENT
-------------------------
Added:
--------
"Generating..." text

==================================================
11. COMPONENT FLOW
==================================================

User Clicks Generate Payslip
        ↓
Modal Opens
        ↓
User Fills Form
        ↓
Clicks Generate
        ↓
handleSubmit() Executes
        ↓
Loading Spinner Appears
        ↓
Modal Closes
        ↓
onSuccess() Executes

==================================================
12. MODAL STRUCTURE
==================================================

-----------------------------------
| Generate Monthly Payslip   [X] |
-----------------------------------
| Employee Dropdown              |
| Month | Year                   |
| Basic Salary                   |
| Allowances | Deductions        |
|                                 |
| Cancel | Generate              |
-----------------------------------

==================================================
13. RESPONSIVE DESIGN
==================================================

✔ Centered Modal
✔ Responsive Width
✔ Grid Layout
✔ Smooth Animation

==================================================
14. FINAL OUTPUT
==================================================

✔ Payslip Generation Modal
✔ Employee Selection
✔ Salary Inputs
✔ Dynamic Month Dropdown
✔ Loading Spinner
✔ Smooth Modal Animation
✔ Responsive Layout
✔ Form Validation

==================================================
*/