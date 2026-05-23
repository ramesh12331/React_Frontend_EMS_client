// Import icons from lucide-react
import {
  Loader2Icon,
  LockIcon,
  X
} from 'lucide-react'

// Import React and useState hook
import React, { useState } from 'react'

// ChangePasswordModal component
// Props:
// open    → controls modal visibility
// onClose → function to close modal
const ChangePasswordModal = ({ open, onClose }) => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Controls loading spinner
  const [loading, setLoading] = useState(false)

  /*
    Stores message information

    type:
      - success
      - error

    text:
      - actual message
  */
  const [message, setMessage] = useState({
    type: "",
    text: ""
  })

  /* ==================================================
     FORM SUBMIT FUNCTION
  ================================================== */

  const handleSubmit = async (e) => {

    // Prevent page reload
    e.preventDefault()

    /*
      Future logic:
      - Validate passwords
      - API request
      - Update password
      - Show success/error messages
    */
  }

  /* ==================================================
     CONDITIONAL RENDERING
  ================================================== */

  /*
    If modal is not open,
    render nothing.
  */
  if (!open) return null

  return (

    /*
      Main modal wrapper

      fixed        → Stays fixed on screen
      inset-0      → Covers entire screen
      z-0          → Layer position
      flex         → Center alignment
    */
    <div
      onClick={onClose}

      className='fixed inset-0 z-0 flex items-center justify-center p-4'
    >

      {/* ==================================================
          BACKDROP OVERLAY
      ================================================== */}

      {/*
        Dark transparent background
        with blur effect
      */}
      <div className='absolute inset-0 bg-black/40 backdrop-blur-sm'/>

      {/* ==================================================
          MODAL CONTAINER
      ================================================== */}

      <div

        /*
          Prevent modal close
          when clicking inside modal.
        */
        onClick={(e) => e.stopPropagation()}

        className='
          relative
          bg-white
          rounded-2xl
          shadow-2xl
          w-full
          max-w-md
          animate-fade-in
        '
      >

        {/* ==================================================
            MODAL HEADER
        ================================================== */}

        <div className='flex items-center justify-between p-6 pb-0'>

          {/* Modal title */}
          <h2 className='text-lg font-medium text-slate-900 flex items-center gap-2'>

            {/* Lock icon */}
            <LockIcon className='w-5 h-5 text-slate-400'/>

            Change Password

          </h2>

          {/* Close button */}
          <button

            onClick={onClose}

            className='
              p-2 rounded-lg
              hover:bg-slate-100
              transition-colors
              text-slate-400
              hover:text-slate-600
            '
          >

            {/* X close icon */}
            <X className='w-5 h-5'/>

          </button>

        </div>

        {/* ==================================================
            FORM SECTION
        ================================================== */}

        <form
          onSubmit={handleSubmit}

          className='p-6 space-y-5'
        >

          {/* ==================================================
              MESSAGE ALERT
          ================================================== */}

          {message.text && (

            /*
              Dynamic success/error message
            */
            <div

              className={`
                p-3 rounded-xl text-sm
                flex items-start gap-3

                ${
                  message.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }
              `}
            >

              {/* Small colored dot */}
              <div

                className={`
                  w-1.5 h-1.5
                  rounded-full
                  mt-1.5 shrink-0

                  ${
                    message.type === "success"
                      ? "bg-emerald-500"
                      : "bg-rose-500"
                  }
                `}
              />

              {/* Message text */}
              {message.text}

            </div>
          )}

          {/* ==================================================
              CURRENT PASSWORD FIELD
          ================================================== */}

          <div>

            {/* Label */}
            <label className='block text-sm font-medium text-slate-700 mb-2'>
              Current Password
            </label>

            {/* Input field */}
            <input
              type="password"
              name='currentPassword'
              required

              className='
                w-full px-4 py-3
                border border-slate-300
                rounded-lg
                focus:outline-none
                focus:ring-2 focus:ring-indigo-500
              '
            />

          </div>

          {/* ==================================================
              NEW PASSWORD FIELD
          ================================================== */}

          <div>

            {/* Label */}
            <label className='block text-sm font-medium text-slate-700 mb-2'>
              New Password
            </label>

            {/* Input field */}
            <input
              type="password"

              /*
                NOTE:
                Should ideally be:
                name="newPassword"

                Current code uses:
                name="currentPassword"
              */
              name='newPassword'

              required

              className='
                w-full px-4 py-3
                border border-slate-300
                rounded-lg
                focus:outline-none
                focus:ring-2 focus:ring-indigo-500
              '
            />

          </div>

          {/* ==================================================
              ACTION BUTTONS
          ================================================== */}

          <div className='flex gap-3 pt-2'>

            {/* Cancel button */}
            <button
              type='button'

              onClick={onClose}

              className='btn-secondary flex-1'
            >

              Cancel

            </button>

            {/* Submit button */}
            <button

              type='submit'

              disabled={loading}

              className='
                btn-primary
                flex-1
                flex justify-center items-center gap-2
              '
            >

              {/* Loading spinner */}
              {loading && (
                <Loader2Icon className='w-4 h-4 animate-spin'/>
              )}

              Update Password

            </button>

          </div>

        </form>
      </div>
    </div>
  )
}

// Export component
export default ChangePasswordModal


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates a modal popup for changing password.
- Allows users to:
    ✔ Enter current password
    ✔ Enter new password
    ✔ Submit update request

==================================================
2. PROPS USED
==================================================

open
-----
Controls modal visibility.

true  → Show modal
false → Hide modal

onClose
--------
Function to close modal.

==================================================
3. STATE VARIABLES
==================================================

loading
--------
Controls loading spinner.

message
--------
Stores:
✔ Success message
✔ Error message

Structure:
-----------
{
  type: "",
  text: ""
}

==================================================
4. CONDITIONAL RENDERING
==================================================

if (!open) return null

Meaning:
---------
- Modal renders only when open=true.

==================================================
5. MODAL OVERLAY
==================================================

<div className='absolute inset-0 bg-black/40 backdrop-blur-sm'/>

Purpose:
---------
✔ Darkens background
✔ Adds blur effect
✔ Focuses attention on modal

==================================================
6. EVENT PROPAGATION
==================================================

onClick={onClose}
------------------
Closes modal when clicking outside.

e.stopPropagation()
-------------------
Prevents modal close when clicking inside.

==================================================
7. MESSAGE ALERT
==================================================

Dynamic styles based on:

message.type === "success"

Possible types:
----------------
✔ success
✔ error

==================================================
8. FORM FIELDS
==================================================

✔ Current Password
✔ New Password

Both fields:
--------------
- Required
- Password type inputs

==================================================
9. BUTTONS
==================================================

A. Cancel Button
-----------------
- Closes modal.

B. Update Password Button
--------------------------
- Submits form.
- Shows spinner while loading.

==================================================
10. LOADING SPINNER
==================================================

{loading && <Loader2Icon/>}

Meaning:
---------
- Spinner appears only when loading=true.

==================================================
11. IMPORTANT FIXES
==================================================

A. TYPO FIX
-----------
Current:
--------
onClick={loading}

Correct:
--------
disabled={loading}

B. INPUT NAME FIX
-----------------
Current:
--------
name="currentPassword"

Correct:
--------
name="newPassword"

==================================================
12. COMPONENT FLOW
==================================================

User Opens Modal
        ↓
Modal Appears
        ↓
User Enters Passwords
        ↓
Clicks Update Password
        ↓
handleSubmit() Runs
        ↓
Loading Spinner Shows
        ↓
Success/Error Message Displays

==================================================
13. MODAL STRUCTURE
==================================================

-----------------------------------
| Change Password   [X]           |
-----------------------------------
| Current Password Input          |
| New Password Input              |
|                                 |
| Cancel | Update Password        |
-----------------------------------

==================================================
14. FINAL OUTPUT
==================================================

✔ Modal Popup
✔ Overlay Background
✔ Password Inputs
✔ Loading Spinner
✔ Success/Error Alerts
✔ Close Functionality
✔ Responsive Design
✔ Smooth Animations

==================================================
*/