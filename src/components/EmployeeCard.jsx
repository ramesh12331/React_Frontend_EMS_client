// Import icons from lucide-react
import {
  PencilIcon,
  Trash2Icon
} from 'lucide-react'

// Import React library
import React from 'react'

// EmployeeCard component
// Props:
// employee  → employee data object
// onDelete  → function to delete employee
// onEdit    → function to edit employee
const EmployeeCard = ({ employee, onDelete, onEdit }) => {

  /* ==================================================
     DELETE FUNCTION
  ================================================== */

  const handleDelete = async () => {

    /*
      Browser confirmation popup
    */
    if (
      !confirm("Are you sure you want to delete this employee?")
    )
      return;

    /*
      Calls parent delete function
      with employee ID
    */
    onDelete(employee)
  }

  return (

    /*
      Main employee card container

      group → Enables group-hover effects
    */
    <div className='group relative card card-hover overflow-hidden'>

      {/* ==================================================
          IMAGE / AVATAR SECTION
      ================================================== */}

      <div
        className='
          relative
          aspect-4/3
          w-full
          overflow-hidden
          bg-linear-to-br
          from-slate-100
          to-slate-50
        '
      >

        {/* Center content */}
        <div className='w-full h-full flex items-center justify-center'>

          {/* Avatar circle */}
          <div
            className='
              w-20 h-20
              rounded-full
              bg-linear-to-br
              from-indigo-100
              to-slate-100
              flex items-center justify-center
            '
          >

            {/* Employee initials */}
            <span className='text-2xl font-medium text-indigo-400'>

              {/*
                Displays first letter
                of first and last name
              */}
              {employee.firstName[0]}
              {" "}
              {employee.lastName[0]}

            </span>

          </div>
        </div>
      </div>

      {/* ==================================================
          TOP LABELS
      ================================================== */}

      <div className='absolute top-3 left-3 flex gap-2'>

        {/* Department badge */}
        <span
          className='
            bg-white/90
            backdrop-blur-sm
            px-2.5 py-1
            text-xs font-semibold
            text-slate-600
            rounded-lg
            shadow-sm
          '
        >

          {employee.department || "Remote"}

        </span>

        {/* Deleted badge */}
        {employee.isDeleted && (

          <span
            className='
              bg-red-500/60
              font-medium
              text-white
              px-2.5 py-1
              text-xs
              rounded
            '
          >

            DELETED

          </span>
        )}

      </div>

      {/* ==================================================
          HOVER ACTION BUTTONS
      ================================================== */}

      {!employee.isDeleted && (

        <div
          className='
            absolute inset-0
            bg-linear-to-t
            from-indigo-700/20
            via-transparent
            to-transparent

            opacity-0
            group-hover:opacity-100

            transition-opacity

            flex items-end justify-center
            pb-6 gap-3
          '
        >

          {/* ================= EDIT BUTTON ================= */}

          <button

            // Opens edit modal/form
            onClick={() => onEdit(employee)}

            className='
              p-2.5
              bg-white/90
              backdrop-blur-sm
              text-slate-700
              hover:text-indigo-600
              rounded-xl
              shadow-lg
              transition-all
              hover:scale-105
            '
          >

            <PencilIcon className='w-4 h-4'/>

          </button>

          {/* ================= DELETE BUTTON ================= */}

          <button

            // Calls delete handler
            onClick={handleDelete}

            className='
              p-2.5
              bg-white/90
              backdrop-blur-sm
              text-slate-700
              hover:text-red-600
              rounded-xl
              shadow-lg
              transition-all
              hover:scale-105
              disabled:opacity-50
            '
          >

            <Trash2Icon className='w-4 h-4'/>

          </button>

        </div>
      )}

      {/* ==================================================
          EMPLOYEE INFO SECTION
      ================================================== */}

      <div className='p-5'>

        {/* Employee full name */}
        <h3 className='text-slate-900 font-medium'>

          {employee.firstName}
          {" "}
          {employee.lastName}

        </h3>

        {/* Employee position */}
        <p className='text-xs text-slate-500'>

          {employee.position}

        </p>

      </div>
    </div>
  )
}

// Export component
export default EmployeeCard


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays employee information in card format.
- Supports:
    ✔ Edit employee
    ✔ Delete employee
    ✔ Department display
    ✔ Deleted status

==================================================
2. PROPS USED
==================================================

employee
---------
Contains employee details.

onDelete
---------
Function to delete employee.

onEdit
-------
Function to edit employee.

==================================================
3. EMPLOYEE DATA USED
==================================================

employee.firstName
employee.lastName
employee.department
employee.position
employee.isDeleted

==================================================
4. AVATAR GENERATION
==================================================

Displays employee initials.

Example:
---------
John Doe
→ JD

Logic:
-------
employee.firstName[0]
employee.lastName[0]

==================================================
5. CONDITIONAL RENDERING
==================================================

A. DELETED BADGE
----------------
{employee.isDeleted && (...)}

- Displays only if employee is deleted.

B. ACTION BUTTONS
-----------------
{!employee.isDeleted && (...)}

- Buttons hidden for deleted employees.

==================================================
6. HOVER EFFECTS
==================================================

group-hover:opacity-100

Meaning:
---------
- Action buttons appear on hover.

==================================================
7. ACTION BUTTONS
==================================================

A. EDIT BUTTON
----------------
onClick={() => onEdit(employee)}

Purpose:
---------
- Opens edit functionality.

B. DELETE BUTTON
------------------
onClick={handleDelete}

Purpose:
---------
- Shows confirmation popup.
- Deletes employee if confirmed.

==================================================
8. DELETE FLOW
==================================================

User Clicks Delete
        ↓
confirm() Popup Appears
        ↓
User Confirms
        ↓
onDelete(employee) Executes

==================================================
9. IMPORTANT FIXES
==================================================

A. TYPO FIX
-----------
Current:
--------
employee.firstname

Correct:
--------
employee.firstName

B. DELETE FUNCTION FIX
----------------------
Current:
--------
handleDelete only confirms.

Correct:
--------
Should call:
onDelete(employee)

==================================================
10. TAILWIND CLASSES USED
==================================================

group                 → Group hover effects
overflow-hidden       → Prevent overflow
rounded-full          → Circular avatar
backdrop-blur-sm      → Blur effect
transition-all        → Smooth animation
hover:scale-105       → Button zoom effect
opacity-0             → Hidden initially

==================================================
11. CARD STRUCTURE
==================================================

-----------------------------------
| Department Badge                |
|                                 |
|         Avatar Initials         |
|                                 |
|   [Edit]   [Delete] (Hover)     |
-----------------------------------
| Employee Name                   |
| Position                        |
-----------------------------------

==================================================
12. COMPONENT FLOW
==================================================

Employee Data Received
        ↓
Avatar Initials Generated
        ↓
Department Badge Rendered
        ↓
Hover Buttons Enabled
        ↓
User Interacts with Card

==================================================
13. FINAL OUTPUT
==================================================

✔ Employee Card UI
✔ Dynamic Employee Data
✔ Avatar Initials
✔ Edit Functionality
✔ Delete Confirmation
✔ Hover Actions
✔ Responsive Design
✔ Modern Card Styling

==================================================
*/