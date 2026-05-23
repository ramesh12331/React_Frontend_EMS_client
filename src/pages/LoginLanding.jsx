// Import React library
import React from 'react'

// Import custom left-side login section component
import LoginLeftSide from '../components/LoginLeftSide'

// Import icons from lucide-react
import { ArrowRightIcon, ShieldIcon, UserIcon } from 'lucide-react'

// Import Link component for navigation
import { Link } from 'react-router-dom'

// LoginLanding component
const LoginLanding = () => {

  /*
    portalOptions array stores portal information.

    Each object contains:
    - to          → Navigation path
    - title       → Portal name
    - description → Short explanation
    - icon        → Icon component
  */
  const portalOptions = [

    // Admin portal configuration
    {
      to: "/login/admin",
      title: "Admin Portal",
      description:
        "Manage employees, departments, payroll and system configuration.",
      icon: ShieldIcon
    },

    // Employee portal configuration
    {
      to: "/login/employee",
      title: "Employee Portal",
      description:
        "View your profile, track attendance, request time off, and access payslips",
      icon: UserIcon
    }
  ]

  return (

    /*
      Main container

      min-h-screen → Full screen height
      flex         → Flexbox layout
      flex-col     → Column layout on small screens
      md:flex-row  → Row layout on medium+ screens
    */
    <div className='min-h-screen flex flex-col md:flex-row'>

      {/* Left side section */}
      <LoginLeftSide/>

      {/*
        Right side section
        
        Contains:
        - Header
        - Portal selection cards
        - Footer
      */}
      <div className='w-full md:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-16 relative overflow-y-auto min-h-screen'>

        {/* Content container */}
        <div className='w-full max-w-md animate-fade-in relative'>

          {/* ================= HEADER ================= */}
          <div className='mb-10 text-center md:text-left'>

            {/* Main heading */}
            <h2 className='text-3xl font-medium text-slate-900 tracking-tight mb-3'>
              Welcome Back
            </h2>

            {/* Subtitle */}
            <p className='text-slate-500'>
              Select your portal to securely access the system.
            </p>

          </div>

          {/* ================= PORTALS LIST ================= */}
          <div className='space-y-4'>

            {/*
              map() loops through portalOptions array
              and creates a card for each portal.
            */}
            {portalOptions.map((portal) => (

              /*
                Link component:
                Navigates user to selected portal.
              */
              <Link
                key={portal.to}
                to={portal.to}

                className='group block bg-slate-50 border border-slate-200 rounded-lg p-5 sm:p-6 transition-all duration-300 hover:border-indigo-400 hover:bg-indigo-50'
              >

                {/* Card content */}
                <div className='relative z-10 flex items-center justify-between gap-4 sm:gap-5'>

                  {/* Left content */}
                  <div>

                    {/* Portal title */}
                    <h3 className='text-lg text-slate-800 group-hover:text-indigo-600 mb-1 transition-colors'>
                      {portal.title}
                    </h3>

                    {/* Portal description */}
                    <p className='text-sm text-slate-500'>
                      {portal.description}
                    </p>

                  </div>

                  {/* Right arrow icon */}
                  <ArrowRightIcon
                    className='w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-all duration-300'
                  />

                </div>

              </Link>
            ))}

          </div>

          {/* ================= FOOTER ================= */}
          <div className='mt-12 text-center md:text-left text-sm text-slate-400'>

            <p>
              © {new Date().getFullYear()} GreatStack. All rights reserved.
            </p>

          </div>

        </div>
      </div>
    </div>
  )
}

// Export LoginLanding component
export default LoginLanding


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE OF THIS COMPONENT
--------------------------------------------------
- Creates the login landing page.
- Allows users to choose:
    • Admin Portal
    • Employee Portal

==================================================
2. MAIN SECTIONS
==================================================

A. Left Section
----------------
<LoginLeftSide/>

- Displays branding or illustration content.
- Appears on the left side.

B. Right Section
----------------
Contains:
- Welcome heading
- Portal selection cards
- Footer

==================================================
3. portalOptions ARRAY
==================================================

Stores portal data dynamically.

Example:

{
  to: "/login/admin",
  title: "Admin Portal",
  description: "...",
  icon: ShieldIcon
}

Benefits:
- Cleaner code
- Reusable structure
- Easy to add more portals

==================================================
4. map() FUNCTION
==================================================

portalOptions.map((portal) => (...))

- Loops through each portal object.
- Generates portal cards dynamically.

==================================================
5. Link COMPONENT
==================================================

Used for page navigation.

Example:
<Link to="/login/admin">

- Navigates without page refresh.
- React Router handles routing internally.

==================================================
6. ICONS USED
==================================================

ShieldIcon → Admin portal
UserIcon   → Employee portal
ArrowRightIcon → Navigation indicator

==================================================
7. TAILWIND CSS CLASSES
==================================================

flex               → Flexbox layout
min-h-screen       → Full viewport height
rounded-lg         → Rounded corners
transition-all     → Smooth animation
hover:bg-indigo-50 → Hover background effect
group-hover        → Child hover effects

==================================================
8. RESPONSIVE DESIGN
==================================================

flex-col      → Mobile layout
md:flex-row   → Desktop layout

Mobile:
---------
[Top Section]
[Bottom Section]

Desktop:
---------
[Left Side | Right Side]

==================================================
9. APPLICATION FLOW
==================================================

User Opens Login Page
          ↓
LoginLanding Component Loads
          ↓
portalOptions Array Read
          ↓
map() Creates Portal Cards
          ↓
User Clicks a Portal
          ↓
React Router Navigates
          ↓
Login Form Opens

==================================================
10. FINAL OUTPUT
==================================================

Displays:
✔ Welcome Message
✔ Admin Portal Card
✔ Employee Portal Card
✔ Hover Animations
✔ Responsive Layout
✔ Footer Section

==================================================
*/