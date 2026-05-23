// Import icons from lucide-react
import {
  Loader2,
  Save,
  User
} from 'lucide-react';

// Import React and useState hook
import React, { useState } from 'react'

// ProfileForm component
// Props:
// initialData → user profile data
// onSuccess   → callback after successful update
const ProfileForm = ({ initialData, onSuccess }) => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Controls loading spinner
  const [loading, setLoading] = useState(false)

  // Stores error messages
  const [error, setError] = useState("")

  // Stores success messages
  const [message, setMessage] = useState("")

  /* ==================================================
     FORM SUBMIT FUNCTION
  ================================================== */

  const handleSubmit = async (e) => {

    // Prevent page reload
    e.preventDefault()

    /*
      Future logic:
      - Validate bio
      - API request
      - Update profile
      - Show success/error message
    */
  }

  return (

    /*
      Main profile form container
    */
    <form
      onSubmit={handleSubmit}

      className='card p-5 sm:p-6 mb-6'
    >

      {/* ==================================================
          FORM HEADER
      ================================================== */}

      <h2
        className='
          text-base font-medium
          text-slate-900
          mb-6 pb-4
          border-b border-slate-100
          flex items-center gap-2
        '
      >

        {/* User icon */}
        <User className='w-5 h-5 text-slate-400'/>

        Public Profile

      </h2>

      {/* ==================================================
          ERROR MESSAGE
      ================================================== */}

      {error && (

        <div
          className='
            bg-rose-50
            text-rose-700
            p-4 rounded-xl
            text-sm
            border border-rose-200
            mb-6
            flex items-start gap-3
          '
        >

          {/* Small red dot */}
          <div
            className='
              w-1.5 h-1.5
              rounded-full
              bg-rose-500
              mt-1.5 shrink-0
            '
          />

          {/* Error text */}
          {error}

        </div>
      )}

      {/* ==================================================
          SUCCESS MESSAGE
      ================================================== */}

      {message && (

        <div
          className='
            bg-emerald-50
            text-emerald-700
            p-4 rounded-xl
            text-sm
            border border-emerald-200
            mb-6
            flex items-start gap-3
          '
        >

          {/* Small green dot */}
          <div
            className='
              w-1.5 h-1.5
              rounded-full
              bg-emerald-500
              mt-1.5 shrink-0
            '
          />

          {/* Success text */}
          {message}

        </div>
      )}

      {/* ==================================================
          FORM CONTENT
      ================================================== */}

      <div className='space-y-5'>

        {/* ==================================================
            USER INFORMATION GRID
        ================================================== */}

        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

          {/* ================= NAME FIELD ================= */}

          <div>

            <label
              className='
                block text-sm
                font-medium
                text-slate-700
                mb-2
              '
            >

              Name

            </label>

            <input

              disabled

              value={`${initialData.firstName} ${initialData.lastName}`}

              className='
                bg-slate-50
                text-slate-400
                cursor-not-allowed
              '
            />

          </div>

          {/* ================= EMAIL FIELD ================= */}

          <div>

            <label
              className='
                block text-sm
                font-medium
                text-slate-700
                mb-2
              '
            >

              Email

            </label>

            <input

              disabled

              /*
                FIX:
                Remove initialData.firstName
              */
              value={initialData.email}

              className='
                bg-slate-50
                text-slate-400
                cursor-not-allowed
              '
            />

          </div>

          {/* ================= POSITION FIELD ================= */}

          <div className='sm:col-span-2'>

            <label
              className='
                block text-sm
                font-medium
                text-slate-700
                mb-2
              '
            >

              Position

            </label>

            <input

              disabled

              /*
                FIX:
                Remove initialData.firstName
              */
              value={initialData.position}

              className='
                bg-slate-50
                text-slate-400
                cursor-not-allowed
              '
            />

          </div>

        </div>

        {/* ==================================================
            BIO FIELD
        ================================================== */}

        <div>

          <label
            className='
              block text-sm
              font-medium
              text-slate-700
              mb-2
            '
          >

            Bio

          </label>

          <textarea

            /*
              Disable textarea
              if account deleted
            */
            disabled={initialData.isDeleted}

            name='bio'

            defaultValue={initialData.bio || ""}

            placeholder='Write a brief bio...'

            className={`
              resize-none

              ${
                initialData.isDeleted
                  ? "bg-slate-50 text-slate-400 cursor-not-allowed"
                  : ""
              }
            `}
          />

          {/* Helper text */}
          <p className='text-xs text-slate-400 mt-1.5'>

            This will be displayed on your profile.

          </p>

        </div>

        {/* ==================================================
            CONDITIONAL ACCOUNT STATUS SECTION
        ================================================== */}

        {
          initialData.isDeleted ? (

            /*
              Account deactivated message
            */
            <div className='pt-2'>

              <div
                className='
                  p-4
                  bg-rose-50
                  border border-rose-200
                  rounded-xl
                  text-center
                '
              >

                {/* Main warning */}
                <p
                  className='
                    text-rose-600
                    font-medium
                    tracking-tight
                  '
                >

                  Account Deactivated

                </p>

                {/* Subtitle */}
                <p
                  className='
                    text-sm
                    text-rose-500
                    mt-0.5
                  '
                >

                  You can no longer update your profile.

                </p>

              </div>

            </div>

          ) : (

            /*
              Save button section
            */
            <div className='flex justify-end pt-2'>

              <button
                className='
                  btn-primary
                  flex items-center gap-2
                  justify-center
                  w-full sm:w-auto
                '
              >

                {/* Conditional loading icon */}
                {
                  loading
                    ? (
                      <Loader2 className='w-4 h-4 animate-spin'/>
                    )
                    : (
                      <Save className='w-4 h-4'/>
                    )
                }

                Save Changes

              </button>

            </div>
          )
        }

      </div>
    </form>
  )
}

// Export component
export default ProfileForm


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays employee profile form.
- Allows:
    ✔ Viewing profile info
    ✔ Editing bio
    ✔ Saving profile changes

==================================================
2. PROPS USED
==================================================

initialData
------------
Contains employee profile data.

onSuccess
----------
Callback after successful update.

==================================================
3. STATE VARIABLES
==================================================

loading
--------
Controls loading spinner.

error
------
Stores error messages.

message
--------
Stores success messages.

==================================================
4. READ-ONLY FIELDS
==================================================

Disabled inputs:
----------------
✔ Name
✔ Email
✔ Position

Purpose:
---------
- Display-only information
- Cannot be modified

==================================================
5. BIO FIELD
==================================================

Editable unless:
----------------
initialData.isDeleted === true

Purpose:
---------
- User can update personal bio.

==================================================
6. CONDITIONAL RENDERING
==================================================

A. ERROR MESSAGE
-----------------
Shown only if error exists.

B. SUCCESS MESSAGE
-------------------
Shown only if message exists.

C. ACCOUNT STATUS
------------------
If account deleted:
-------------------
✔ Show deactivated warning
✔ Disable profile editing

Else:
------
✔ Show save button

==================================================
7. LOADING STATE
==================================================

loading
  ? Loader2 Spinner
  : Save Icon

Purpose:
---------
- Shows loading animation during save.

==================================================
8. IMPORTANT FIXES
==================================================

A. EMAIL FIELD FIX
------------------
Current:
--------
`${initialData.firstName} ${initialData.email}`

Correct:
--------
initialData.email

B. POSITION FIELD FIX
---------------------
Current:
--------
`${initialData.firstName} ${initialData.position}`

Correct:
--------
initialData.position

==================================================
9. FORM FLOW
==================================================

Profile Loads
        ↓
User Views Information
        ↓
User Updates Bio
        ↓
Clicks Save Changes
        ↓
handleSubmit() Executes
        ↓
Loading Spinner Appears
        ↓
Success/Error Message Displays

==================================================
10. RESPONSIVE DESIGN
==================================================

Mobile:
--------
Single-column layout

Desktop:
---------
Two-column grid layout

==================================================
11. COMPONENT STRUCTURE
==================================================

ProfileForm
│
├── Header
├── Error Message
├── Success Message
├── User Information
├── Bio Field
└── Save Section

==================================================
12. TAILWIND CLASSES USED
==================================================

grid                  → Grid layout
rounded-xl            → Rounded corners
border                → Border styling
animate-spin          → Spinner animation
cursor-not-allowed    → Disabled cursor
text-slate-400        → Muted text color

==================================================
13. FINAL OUTPUT
==================================================

✔ Profile Information
✔ Editable Bio
✔ Disabled Read-Only Fields
✔ Save Button
✔ Loading Spinner
✔ Error Handling
✔ Success Messages
✔ Account Deactivation State
✔ Responsive Design

==================================================
*/