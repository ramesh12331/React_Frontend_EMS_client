// Import React library
import React from 'react'

// Loading component
const Loading = () => {

  return (

    /*
      Main container

      flex            → Enables flexbox
      justify-center  → Horizontally centers content
      items-center    → Vertically centers content
      h-screen        → Full screen height
    */
    <div className='flex justify-center items-center h-screen'>

      {/*
        Spinner element

        animate-spin      → Continuous spinning animation
        size-8            → Width & height
        border-2          → Border thickness
        border-indigo-600 → Spinner color
        border-t-transparent
                           → Transparent top border
                              creates spinner effect
        rounded-full      → Makes perfect circle
      */}
      <div
        className='
          animate-spin
          size-8
          border-2
          border-indigo-600
          border-t-transparent
          rounded-full
        '
      />

    </div>
  )
}

// Export component
export default Loading


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays a loading spinner.
- Used while:
    ✔ Fetching data
    ✔ Waiting for API response
    ✔ Processing actions
    ✔ Loading pages/components

==================================================
2. MAIN CONTAINER
==================================================

<div className='flex justify-center items-center h-screen'>

Purpose:
---------
✔ Centers spinner horizontally
✔ Centers spinner vertically
✔ Uses full screen height

==================================================
3. SPINNER ELEMENT
==================================================

<div className='animate-spin ...'/>

Creates animated circular loader.

==================================================
4. HOW THE SPINNER WORKS
==================================================

border-2
---------
Creates circular border.

border-indigo-600
------------------
Adds spinner color.

border-t-transparent
---------------------
Top border becomes transparent.

Result:
--------
Creates rotating loading effect.

==================================================
5. ANIMATION
==================================================

animate-spin

Purpose:
---------
- Continuously rotates spinner.

==================================================
6. SHAPE
==================================================

rounded-full

Purpose:
---------
- Makes element perfectly circular.

==================================================
7. SIZE
==================================================

size-8

Equivalent:
-------------
width: 2rem
height: 2rem

==================================================
8. COMPONENT FLOW
==================================================

Loading Component Renders
        ↓
Container Centers Content
        ↓
Spinner Appears
        ↓
animate-spin Rotates Spinner

==================================================
9. VISUAL STRUCTURE
==================================================

-------------------------
|                       |
|         ⟳             |
|                       |
-------------------------

Centered vertically and horizontally.

==================================================
10. USE CASES
==================================================

✔ API Requests
✔ Page Loading
✔ Authentication
✔ Data Fetching
✔ Form Submission
✔ Lazy Loading

==================================================
11. FINAL OUTPUT
==================================================

✔ Animated Spinner
✔ Centered Layout
✔ Smooth Rotation
✔ Minimal UI
✔ Reusable Component
✔ Full Screen Loader

==================================================
*/