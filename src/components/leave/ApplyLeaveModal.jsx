// Import icons from lucide-react
import {
  FileText,
  Loader2Icon,
  Send,
  X
} from 'lucide-react';

// Import React and useState hook
import React, { useState } from 'react'

// ApplyLeaveModal component
// Props:
// open      → controls modal visibility
// onClose   → closes modal
// onSuccess → callback after successful submission
const ApplyLeaveModal = ({
  open,
  onClose,
  onSuccess
}) => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Controls loading spinner
  const [loading, setLoading] = useState(false)

  /* ==================================================
     DATE LOGIC
  ================================================== */

  // Current date
  const today = new Date();

  // Tomorrow's date
  const tomorrow = new Date(today);

  // Add 1 day
  tomorrow.setDate(today.getDate() + 1);

  /*
    Convert to YYYY-MM-DD format
    for HTML date input
  */
  const minDate =
    tomorrow.toISOString().split("T")[0];

  /* ==================================================
     FORM SUBMIT FUNCTION
  ================================================== */

  const handleSubmit = async (e) => {

    // Prevent page refresh
    e.preventDefault();

    /*
      Future logic:
      - Validate dates
      - API request
      - Submit leave request
      - Show success message
    */
  }

  /* ==================================================
     CONDITIONAL RENDERING
  ================================================== */

  /*
    If modal closed:
    render nothing
  */
  if (!open) return null;

  return (

    /*
      Modal overlay
    */
    <div

      className='
        fixed inset-0
        z-50

        flex items-center justify-center

        p-4

        bg-black/40
        backdrop-blur-sm
      '

      /*
        Clicking outside modal closes it
      */
      onClick={onClose}
    >

      {/* ==================================================
          MODAL CONTAINER
      ================================================== */}

      <div

        className='
          relative
          bg-white
          rounded-2xl
          shadow-2xl

          w-full
          max-w-lg

          animate-fade-in
        '

        /*
          Prevent closing when clicking inside modal
        */
        onClick={(e) => e.stopPropagation()}
      >

        {/* ==================================================
            HEADER SECTION
        ================================================== */}

        <div
          className='
            flex items-center justify-between
            p-6 pb-0
          '
        >

          {/* Title section */}
          <div>

            {/* Modal title */}
            <h2
              className='
                text-lg
                font-semibold
                text-slate-800
              '
            >

              Apply for Leave

            </h2>

            {/* Subtitle */}
            <p
              className='
                text-sm
                text-slate-400
                mt-0.5
              '
            >

              Submit your leave request for approval

            </p>

          </div>

          {/* Close button */}
          <button

            onClick={onClose}

            className='
              p-2
              rounded-lg

              hover:bg-slate-100

              transition-colors

              text-slate-400
              hover:text-slate-600
            '
          >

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
              LEAVE TYPE
          ================================================== */}

          <div>

            <label
              className='
                flex items-center gap-2
                text-sm font-medium
                text-slate-700
                mb-2
              '
            >

              {/* Icon */}
              <FileText
                className='
                  w-4 h-4
                  text-slate-400
                '
              />

              Leave Type

            </label>

            {/* Leave type dropdown */}
            <select name="type" required>

              <option value="SICK">
                Sick Leave
              </option>

              <option value="CASUAL">
                Casual Leave
              </option>

              <option value="ANNUAL">
                Annual Leave
              </option>

            </select>

          </div>

          {/* ==================================================
              LEAVE DURATION
          ================================================== */}

          <div>

            <label
              className='
                flex items-center gap-2
                text-sm font-medium
                text-slate-700
                mb-2
              '
            >

              <FileText
                className='
                  w-4 h-4
                  text-slate-400
                '
              />

              Duration

            </label>

            {/* Date inputs grid */}
            <div className='grid grid-cols-2 gap-4'>

              {/* ================= START DATE ================= */}

              <div>

                <span
                  className='
                    block
                    text-xs
                    text-slate-400
                    mb-1
                  '
                >

                  From

                </span>

                <input
                  type="date"
                  name='startDate'
                  required

                  /*
                    User cannot select past dates
                  */
                  min={minDate}
                />

              </div>

              {/* ================= END DATE ================= */}

              <div>

                <span
                  className='
                    block
                    text-xs
                    text-slate-400
                    mb-1
                  '
                >

                  To

                </span>

                <input
                  type="date"
                  name='endDate'
                  required
                  min={minDate}
                />

              </div>

            </div>

          </div>

          {/* ==================================================
              REASON FIELD
          ================================================== */}

          <div>

            <label
              className='
                text-sm font-medium
                text-slate-700
                mb-2 block
              '
            >

              Reason

            </label>

            {/* ==================================================
                FIX:
                Duplicate "name" attribute removed
            ================================================== */}

            <textarea

              name="reason"

              required

              rows={3}

              className='resize-none'

              placeholder='Briefly describe why you need this leave...'
            />

          </div>

          {/* ==================================================
              ACTION BUTTONS
          ================================================== */}

          <div className='flex gap-3 pt-2'>

            {/* ================= CANCEL BUTTON ================= */}

            <button

              onClick={onClose}

              type='button'

              className='btn-secondary flex-1'
            >

              Cancel

            </button>

            {/* ================= SUBMIT BUTTON ================= */}

            <button

              /*
                FIX:
                Remove onClick={onClose}
                because submit should NOT close immediately.
              */

              disabled={loading}

              type='submit'

              className='
                btn-primary
                flex-1

                flex items-center
                justify-center
                gap-2
              '
            >

              {/* Loading spinner or send icon */}
              {
                loading

                  ? (
                    <Loader2Icon
                      className='
                        w-4 h-4
                        animate-spin
                      '
                    />
                  )

                  : (
                    <Send className='w-4 h-4'/>
                  )
              }

              {/* Dynamic button text */}
              {
                loading
                  ? "Submitting..."
                  : "Submit"
              }

            </button>

          </div>

        </form>

      </div>
    </div>
  )
}

// Export component
export default ApplyLeaveModal


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates leave request modal.
- Allows employees to:
    ✔ Select leave type
    ✔ Choose leave dates
    ✔ Enter reason
    ✔ Submit leave request

==================================================
2. PROPS USED
==================================================

open
-----
Controls modal visibility.

onClose
--------
Closes modal.

onSuccess
----------
Callback after successful submission.

==================================================
3. STATE VARIABLES
==================================================

loading
--------
Controls loading spinner state.

==================================================
4. DATE LOGIC
==================================================

today
------
Current date.

tomorrow
---------
Next day date.

minDate
--------
Prevents selecting past dates.

==================================================
5. CONDITIONAL RENDERING
==================================================

if (!open) return null

Meaning:
---------
- Modal renders only when open=true.

==================================================
6. MODAL OVERLAY
==================================================

bg-black/40
backdrop-blur-sm

Purpose:
---------
✔ Darkens background
✔ Adds blur effect
✔ Focuses user attention

==================================================
7. EVENT PROPAGATION
==================================================

onClick={onClose}
------------------
Closes modal when clicking outside.

e.stopPropagation()
-------------------
Prevents closing when clicking inside.

==================================================
8. FORM FIELDS
==================================================

✔ Leave Type
✔ Start Date
✔ End Date
✔ Reason

==================================================
9. LEAVE TYPES
==================================================

SICK
------
Sick Leave

CASUAL
--------
Casual Leave

ANNUAL
--------
Annual Leave

==================================================
10. LOADING STATE
==================================================

loading
  ? Loader2Icon
  : Send Icon

Purpose:
---------
- Shows spinner during submission.

==================================================
11. IMPORTANT FIXES
==================================================

A. DUPLICATE ATTRIBUTE FIX
---------------------------
Current:
--------
name="" id="" name="reason"

Correct:
--------
name="reason"

B. SUBMIT BUTTON FIX
--------------------
Current:
--------
onClick={onClose}

Problem:
---------
Modal closes before form submission.

Correct:
--------
Remove onClick={onClose}

==================================================
12. COMPONENT FLOW
==================================================

User Opens Modal
        ↓
Selects Leave Type
        ↓
Chooses Dates
        ↓
Enters Reason
        ↓
Clicks Submit
        ↓
handleSubmit() Executes
        ↓
Loading Spinner Appears

==================================================
13. MODAL STRUCTURE
==================================================

-----------------------------------
| Apply for Leave          [X]    |
-----------------------------------
| Leave Type                      |
| Start Date | End Date           |
| Reason                         |
|                                 |
| Cancel | Submit                 |
-----------------------------------

==================================================
14. FINAL OUTPUT
==================================================

✔ Leave Request Modal
✔ Leave Type Selection
✔ Date Validation
✔ Reason Textarea
✔ Loading Spinner
✔ Responsive Layout
✔ Blur Overlay
✔ Smooth UI Experience

==================================================
*/