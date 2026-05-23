// Import React and useState hook
import React, { useState } from 'react'

// Import navigation hook from React Router
import { useNavigate } from 'react-router-dom'

// Import departments list
import { DEPARTMENTS } from '../assets/assets'

// Import loading spinner icon
import { Loader2Icon } from 'lucide-react'

// EmployeeForm component
// Props:
// initialData → existing employee data (edit mode)
// onSuccess   → callback after successful submit
// onCancel    → callback when cancel button clicked
const EmployeeForm = ({ initialData, onSuccess, onCancel }) => {

  /* ==================================================
     NAVIGATION
  ================================================== */

  // Used for browser navigation
  const navigate = useNavigate()

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Controls loading spinner
  const [loading, setLoading] = useState(false)

  /*
    Determines whether:
    - Create mode
    - Edit mode
  */
  const isEditMode = !!initialData

  /* ==================================================
     FORM SUBMIT FUNCTION
  ================================================== */

  const handleSubmit = async (e) => {

    // Prevent page refresh
    e.preventDefault()

    /*
      Future logic:
      - Form validation
      - API requests
      - Create/update employee
      - Success/error handling
    */
  }

  return (
    <div>

      {/* ==================================================
          MAIN FORM
      ================================================== */}

      <form
        onSubmit={handleSubmit}

        className='space-y-6 max-w-3xl animate-fade-in'
      >

        {/* ==================================================
            PERSONAL INFORMATION SECTION
        ================================================== */}

        <div className='card p-5 sm:p-6'>

          {/* Section heading */}
          <h3 className='font-medium mb-6 pb-4 border-b border-slate-100'>

            Personal Information

          </h3>

          {/* Input grid */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>

            {/* ================= FIRST NAME ================= */}
            <div>

              <label className='block mb-2'>
                First Name
              </label>

              <input
                name='firstName'
                required
                defaultValue={initialData?.firstName}
              />

            </div>

            {/* ================= LAST NAME ================= */}
            <div>

              <label className='block mb-2'>
                Last Name
              </label>

              <input
                name='lastName'
                required
                defaultValue={initialData?.lastName}
              />

            </div>

            {/* ================= PHONE NUMBER ================= */}
            <div>

              <label className='block mb-2'>
                Phone Number
              </label>

              <input
                name='phone'
                required
                defaultValue={initialData?.phone}
              />

            </div>

            {/* ================= JOIN DATE ================= */}
            <div>

              <label className='block mb-2'>
                Join Date
              </label>

              <input
                type='date'
                name='joinDate'
                required

                /*
                  Converts date to YYYY-MM-DD format
                  for HTML date input.
                */
                defaultValue={
                  initialData?.joinDate
                    ? new Date(initialData.joinDate)
                        .toISOString()
                        .split("T")[0]
                    : ""
                }
              />

            </div>

            {/* ================= BIO ================= */}
            <div className='sm:col-span-2'>

              <label className='block mb-2'>
                Bio (Optional)
              </label>

              <textarea

                name='bio'

                /*
                  FIX:
                  role={3} → rows={3}
                */
                rows={3}

                defaultValue={initialData?.bio}

                className='resize-none'

                placeholder='Brief description...'
              />

            </div>

          </div>
        </div>

        {/* ==================================================
            EMPLOYMENT DETAILS SECTION
        ================================================== */}

        <div className='card p-5 sm:p-6'>

          <h3 className='text-base font-medium text-slate-900 mb-6 pb-4 border-b border-slate-100'>

            Employment Details

          </h3>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>

            {/* ================= DEPARTMENT ================= */}
            <div>

              <label className='block mb-2'>
                Department
              </label>

              <select
                name="department"
                defaultValue={initialData?.department || ""}
              >

                <option value="">
                  Select Department
                </option>

                {/*
                  Dynamically render department options
                */}
                {DEPARTMENTS.map((deptName) => (

                  <option
                    key={deptName}
                    value={deptName}
                  >

                    {deptName}

                  </option>
                ))}

              </select>

            </div>

            {/* ================= POSITION ================= */}
            <div>

              <label className='block mb-2'>
                Position
              </label>

              <input
                name='position'
                required
                defaultValue={initialData?.position}
              />

            </div>

            {/* ================= BASIC SALARY ================= */}
            <div>

              <label className='block mb-2'>
                Basic Salary
              </label>

              <input
                type='number'
                name='basicSalary'
                min="0"
                step="0.01"
                required
                defaultValue={initialData?.basicSalary || 0}
              />

            </div>

            {/* ================= ALLOWANCES ================= */}
            <div>

              <label className='block mb-2'>
                Allowances
              </label>

              <input
                type='number'
                name='allowances'
                min="0"
                step="0.01"
                required
                defaultValue={initialData?.allowances || 0}
              />

            </div>

            {/* ================= DEDUCTIONS ================= */}
            <div>

              <label className='block mb-2'>
                Deductions
              </label>

              <input
                type='number'
                name='deductions'
                min="0"
                step="0.01"
                required
                defaultValue={initialData?.deductions || 0}
              />

            </div>

            {/* ================= EMPLOYMENT STATUS ================= */}

            {isEditMode && (

              <div>

                <label className='block mb-2'>
                  Status
                </label>

                <select
                  name='employmentStatus'
                  required
                  defaultValue={initialData?.employmentStatus}
                >

                  <option value="ACTIVE">
                    Active
                  </option>

                  <option value="INACTIVE">
                    Inactive
                  </option>

                </select>

              </div>
            )}

          </div>
        </div>

        {/* ==================================================
            ACCOUNT SETUP SECTION
        ================================================== */}

        <div className='card p-5 sm:p-6'>

          <h3 className='text-base font-medium text-slate-900 mb-6 pb-4 border-b border-slate-100'>

            Account Setup

          </h3>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-slate-700'>

            {/* ================= EMAIL ================= */}
            <div className='sm:col-span-2'>

              <label className='block mb-2'>
                Work Email
              </label>

              <input
                type='email'
                name='email'
                required
                defaultValue={initialData?.email}
              />

            </div>

            {/* ==================================================
                CREATE MODE PASSWORD
            ================================================== */}

            {!isEditMode && (

              <div>

                <label className='block mb-2'>
                  Temporary Password
                </label>

                <input
                  type='password'
                  name='password'
                  required
                />

              </div>
            )}

            {/* ==================================================
                EDIT MODE PASSWORD
            ================================================== */}

            {isEditMode && (

              <div>

                <label className='block mb-2'>
                  Change Password (Optional)
                </label>

                <input
                  type='password'
                  name='password'

                  /*
                    FIX:
                    Optional password should NOT be required
                  */
                  placeholder='Leave blank to keep current'
                />

              </div>
            )}

            {/* ================= SYSTEM ROLE ================= */}
            <div>

              <label className='block mb-2'>
                System Role
              </label>

              <select
                name='role'
                defaultValue={initialData?.user?.role || "EMPLOYEE"}
              >

                <option value="EMPLOYEE">
                  Employee
                </option>

                <option value="ADMIN">
                  Admin
                </option>

              </select>

            </div>

          </div>
        </div>

        {/* ==================================================
            ACTION BUTTONS
        ================================================== */}

        <div
          className='
            flex flex-col-reverse
            sm:flex-row
            justify-end
            gap-3
            pt-2
          '
        >

          {/* ================= CANCEL BUTTON ================= */}

          <button

            type='button'

            /*
              If onCancel exists:
              → execute it

              Else:
              → go back one page
            */
            onClick={() =>
              (onCancel ? onCancel() : navigate(-1))
            }

            className='btn-secondary'
          >

            Cancel

          </button>

          {/* ================= SUBMIT BUTTON ================= */}

          <button

            type='submit'

            disabled={loading}

            className='
              btn-primary
              flex items-center justify-center
            '
          >

            {/* Loading spinner */}
            {loading && (

              <Loader2Icon
                className='w-4 h-4 mr-2 animate-spin'
              />

            )}

            {/* Dynamic button text */}
            {isEditMode
              ? "Update Employee"
              : "Create Employee"}

          </button>

        </div>

      </form>
    </div>
  )
}

// Export component
export default EmployeeForm


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates employee creation/edit form.
- Supports:
    ✔ Add Employee
    ✔ Edit Employee
    ✔ Account Setup
    ✔ Salary Information

==================================================
2. PROPS USED
==================================================

initialData
------------
Existing employee data for edit mode.

onSuccess
----------
Callback after successful submission.

onCancel
---------
Callback for cancel action.

==================================================
3. EDIT MODE DETECTION
==================================================

const isEditMode = !!initialData

Meaning:
---------
true  → Edit employee
false → Create employee

==================================================
4. FORM SECTIONS
==================================================

A. Personal Information
------------------------
✔ First Name
✔ Last Name
✔ Phone
✔ Join Date
✔ Bio

B. Employment Details
----------------------
✔ Department
✔ Position
✔ Salary
✔ Allowances
✔ Deductions
✔ Status

C. Account Setup
-----------------
✔ Email
✔ Password
✔ Role

==================================================
5. CONDITIONAL RENDERING
==================================================

A. STATUS FIELD
----------------
Shown only in edit mode.

B. PASSWORD FIELD
------------------
Create Mode:
-------------
Temporary password required.

Edit Mode:
-----------
Password optional.

==================================================
6. DEPARTMENTS DROPDOWN
==================================================

DEPARTMENTS.map((deptName)=>...)

Purpose:
---------
- Dynamically generates department options.

==================================================
7. DATE FORMAT LOGIC
==================================================

new Date(initialData.joinDate)
  .toISOString()
  .split("T")[0]

Purpose:
---------
- Converts date into HTML input format:
  YYYY-MM-DD

==================================================
8. BUTTONS
==================================================

A. Cancel Button
-----------------
- Executes onCancel()
OR
- Navigates back

B. Submit Button
-----------------
- Creates or updates employee.

==================================================
9. LOADING SPINNER
==================================================

{loading && <Loader2Icon/>}

Meaning:
---------
- Spinner appears during form submission.

==================================================
10. IMPORTANT FIXES
==================================================

A. TYPO FIX
-----------
Current:
--------
role={3}

Correct:
--------
rows={3}

B. PASSWORD FIX
---------------
Edit mode password:
Should NOT be required.

==================================================
11. RESPONSIVE DESIGN
==================================================

Mobile:
--------
Single-column layout

Desktop:
---------
Two-column layout

==================================================
12. FORM FLOW
==================================================

User Opens Form
        ↓
Fields Render
        ↓
User Enters Information
        ↓
handleSubmit() Executes
        ↓
Loading Spinner Appears
        ↓
Employee Created/Updated

==================================================
13. COMPONENT STRUCTURE
==================================================

EmployeeForm
│
├── Personal Information
├── Employment Details
├── Account Setup
└── Action Buttons

==================================================
14. FINAL OUTPUT
==================================================

✔ Employee Creation Form
✔ Employee Edit Form
✔ Dynamic Department Dropdown
✔ Salary Inputs
✔ Role Selection
✔ Loading Spinner
✔ Responsive Layout
✔ Reusable Form Structure

==================================================

*/