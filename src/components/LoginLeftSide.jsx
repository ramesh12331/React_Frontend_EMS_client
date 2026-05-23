// LoginLeftSide component
const LoginLeftSide = () => {

  return (

    /*
      Main container

      hidden        → Hidden on small screens
      md:flex       → Visible as flexbox on medium+ screens
      w-1/2         → Takes half screen width
      bg-indigo-950 → Dark indigo background
      relative      → Allows absolute-positioned children
      overflow-hidden → Prevents overflow outside container
      border-r      → Right border
    */
    <div className="hidden md:flex w-1/2 bg-indigo-950 relative overflow-hidden border-r border-slate-200">

      {/* ==================================================
          BACKGROUND DECORATION
      ================================================== */}

      {/*
        Decorative blurred circle
        
        absolute   → Positioned freely
        -top-30    → Moves upward
        -left-30   → Moves left
        blur-3xl   → Large blur effect
      */}
      <div className="absolute -top-30 -left-30 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl">
      </div>

      {/* ==================================================
          MAIN CONTENT SECTION
      ================================================== */}

      <div
        className="
          relative z-10
          flex flex-col
          items-start justify-center
          p-12 lg:p-20
          w-full h-full
        "
      >

        {/* ==================================================
            MAIN HEADING
        ================================================== */}

        <h1
          className="
            text-4xl lg:text-5xl
            font-medium
            text-white
            mb-6
            leading-tight
            tracking-tight
          "
        >

          {/* Line break using <br/> */}
          Employee <br />
          Management System

        </h1>

        {/* ==================================================
            DESCRIPTION TEXT
        ================================================== */}

        <p
          className="
            text-slate-400
            text-lg
            max-w-md
            leading-relaxed
          "
        >

          Streamline your workforce operations,
          track attendance, manage payroll,
          and empower your team securely.

        </p>

      </div>

    </div>
  )
}

// Export component
export default LoginLeftSide


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates the left-side section of the login page.
- Displays:
    ✔ Branding
    ✔ Heading
    ✔ Description
    ✔ Background design

==================================================
2. RESPONSIVE BEHAVIOR
==================================================

hidden md:flex

Meaning:
---------
- Hidden on mobile devices
- Visible on medium and larger screens

==================================================
3. MAIN CONTAINER
==================================================

<div className="hidden md:flex w-1/2 ...">

Functions:
-----------
✔ Takes half screen width
✔ Uses dark indigo background
✔ Supports absolute-positioned elements
✔ Prevents overflow

==================================================
4. BACKGROUND EFFECT
==================================================

Blurred Circle:
----------------
<div className="absolute ... blur-3xl">

Purpose:
---------
- Decorative UI effect
- Adds modern glassmorphism style
- Improves visual appearance

==================================================
5. MAIN CONTENT SECTION
==================================================

Contains:
-----------
✔ Heading
✔ Description text

Uses:
------
flex flex-col
justify-center
items-start

Meaning:
---------
- Vertical alignment
- Centered vertically
- Left-aligned content

==================================================
6. HEADING
==================================================

<h1>
  Employee
  Management System
</h1>

Features:
----------
✔ Large typography
✔ White text
✔ Tight spacing
✔ Responsive font size

==================================================
7. DESCRIPTION TEXT
==================================================

Explains:
-----------
- Attendance tracking
- Payroll management
- Workforce operations

Styling:
---------
✔ Soft gray text
✔ Relaxed spacing
✔ Maximum width control

==================================================
8. TAILWIND CSS CLASSES USED
==================================================

hidden             → Hide component
md:flex            → Show on medium screens
w-1/2              → Half width
bg-indigo-950      → Background color
rounded-full       → Perfect circle
blur-3xl           → Large blur effect
leading-tight      → Tight line spacing
tracking-tight     → Tight letter spacing

==================================================
9. LAYOUT STRUCTURE
==================================================

-----------------------------------------
| Decorative Background Circle          |
|                                       |
|   Employee                            |
|   Management System                   |
|                                       |
|   Description Text                    |
|                                       |
-----------------------------------------

==================================================
10. APPLICATION FLOW
==================================================

Login Page Loads
        ↓
LoginLeftSide Renders
        ↓
Background Decoration Appears
        ↓
Heading & Description Display
        ↓
Responsive Layout Applied

==================================================
11. FINAL OUTPUT
==================================================

✔ Professional Branding Section
✔ Modern UI Design
✔ Responsive Visibility
✔ Decorative Blur Effect
✔ Large Typography
✔ Clean Layout
✔ Smooth Visual Experience

==================================================
*/