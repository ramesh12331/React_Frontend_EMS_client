// Import React hooks
import React, { useEffect, useState } from "react";

// Import routing utilities
import { Link, useLocation } from "react-router-dom";

// Import dummy user profile data
import { dummyProfileData } from "../assets/assets";

// Import icons from lucide-react
import {
  CalendarIcon,
  ChevronRightIcon,
  DollarSignIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MenuIcon,
  SettingsIcon,
  UserIcon,
  XIcon
} from "lucide-react";

// Sidebar component
const Sidebar = () => {

  /* ==================================================
     ROUTER LOCATION
  ================================================== */

  /*
    useLocation() gives current route path.
    
    Example:
    /dashboard
    /attendance
  */
  const { pathname } = useLocation();

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Stores logged-in user name
  const [userName, setUserName] = useState("");

  // Controls mobile sidebar visibility
  const [mobileOpen, setMobileOpen] = useState(false);

  /* ==================================================
     LOAD USER NAME
  ================================================== */

  useEffect(() => {

    /*
      Combine first and last name
    */
    setUserName(
      dummyProfileData.firstName +
      " " +
      dummyProfileData.lastName
    );

  }, []);

  /* ==================================================
     CLOSE MOBILE SIDEBAR ON ROUTE CHANGE
  ================================================== */

  useEffect(() => {

    setMobileOpen(false);

  }, [pathname]);

  /* ==================================================
     USER ROLE
  ================================================== */

  /*
    Currently defaults to EMPLOYEE.
    
    Future:
    Should come from authentication state.
  */
  const role = "" || "EMPLOYEE";

  /* ==================================================
     NAVIGATION ITEMS
  ================================================== */

  /*
    Dynamic sidebar links.
    
    Admin:
    ------
    Dashboard
    Employees
    Leave
    Payslips
    Settings

    Employee:
    ---------
    Dashboard
    Attendance
    Leave
    Payslips
    Settings
  */
  const navItems = [

    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboardIcon
    },

    role === "ADMIN"
      ? {
          name: "Employee",
          href: "/employees",
          icon: UserIcon
        }
      : {
          name: "Attendance",
          href: "/attendance",
          icon: CalendarIcon
        },

    {
      name: "Leave",
      href: "/leave",
      icon: FileTextIcon
    },

    {
      name: "PaySlips",
      href: "/payslips",
      icon: DollarSignIcon
    },

    {
      /*
        FIX:
        "/Settings" → "/settings"
      */
      name: "Settings",
      href: "/settings",
      icon: SettingsIcon
    },
  ]

  /* ==================================================
     LOGOUT FUNCTION
  ================================================== */

  const handleLogout = () => {

    /*
      Redirects user to login page
    */
    window.location.href = "/login"
  }

  /* ==================================================
     SIDEBAR CONTENT
  ================================================== */

  /*
    Reusable sidebar layout
    shared by desktop and mobile.
  */
  const sidebarContent = (
    <>

      {/* ==================================================
          BRAND HEADER
      ================================================== */}

      <div className="px-5 pt-6 pb-5 border-b border-white/6">

        <div className="flex items-center justify-between">

          {/* Logo + title */}
          <div className="flex items-center gap-3">

            {/* App icon */}
            <UserIcon className="text-white size-7" />

            {/* App name */}
            <div>

              <p
                className='
                  font-semibold
                  text-[13px]
                  text-white
                  tracking-wide
                '
              >

                Employee MS

              </p>

              <p
                className='
                  text-[11px]
                  text-slate-500
                  font-medium
                '
              >

                Management System

              </p>

            </div>
          </div>

          {/* Mobile close button */}
          <button
            onClick={() => setMobileOpen(false)}

            className='
              lg:hidden
              text-slate-400
              hover:text-white
              p-1
            '
          >

            <XIcon size={20} />

          </button>

        </div>
      </div>

      {/* ==================================================
          USER PROFILE CARD
      ================================================== */}

      {userName && (

        <div
          className='
            mx-3 mt-4 mb-1
            p-3 rounded-lg
            bg-white/3
            border border-white/4
          '
        >

          <div className='flex items-center gap-3'>

            {/* Avatar */}
            <div
              className='
                w-9 h-9
                rounded-lg
                bg-slate-800
                flex items-center justify-center
                ring-1 ring-white/10
                shrink-0
              '
            >

              {/* First letter avatar */}
              <span
                className='
                  text-slate-400
                  text-xs
                  font-semibold
                '
              >

                {userName.charAt(0).toUpperCase()}

              </span>

            </div>

            {/* User info */}
            <div>

              {/* ==================================================
                  FIX:
                  Missing quote in className
              ================================================== */}

              <p
                className='
                  text-[13px]
                  font-medium
                  text-slate-200
                  truncate
                '
              >

                {userName}

              </p>

              <p
                className='
                  text-[11px]
                  text-slate-500
                  truncate
                '
              >

                {
                  role === "ADMIN"
                    ? "Administrator"
                    : "Employee"
                }

              </p>

            </div>

          </div>

        </div>
      )}

      {/* ==================================================
          SECTION LABEL
      ================================================== */}

      <div className="px-5 pt-5 pb-2">

        <p
          className='
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.12em]
            text-slate-500
          '
        >

          Navigation

        </p>

      </div>

      {/* ==================================================
          NAVIGATION LINKS
      ================================================== */}

      <div
        className='
          flex-1
          px-3
          space-y-0.5
          overflow-y-auto
        '
      >

        {navItems.map((item) => {

          /*
            Check if current route is active
          */
          const isActive =
            pathname.startsWith(item.href)

          return (

            <Link

              key={item.name}

              to={item.href}

              className={`
                group
                flex items-center gap-3
                px-3 py-2.5
                rounded-md
                text-[13px]
                font-medium
                transition-all duration-150
                relative

                ${
                  isActive
                    ? "bg-indigo-500/12 text-indigo-300"
                    : "text-slate-300 hover:text-white hover:bg-white/4"
                }
              `}
            >

              {/* Active route indicator */}
              {
                isActive && (

                  <div
                    className='
                      absolute
                      left-0
                      top-1/2
                      -translate-y-1/2
                      w-[3px]
                      h-5
                      rounded-r-full
                      bg-indigo-500
                    '
                  />

                )
              }

              {/* Dynamic icon */}
              <item.icon
                className={`
                  w-[17px]
                  h-[17px]
                  shrink-0

                  ${
                    isActive
                      ? "text-indigo-300"
                      : "text-slate-400 group-hover:text-slate-300"
                  }
                `}
              />

              {/* Nav title */}
              <span className='flex-1'>

                {item.name}

              </span>

              {/* Right arrow indicator */}
              {
                isActive && (

                  <ChevronRightIcon
                    className='
                      w-3.5 h-3.5
                      text-indigo-500/50
                    '
                  />

                )
              }

            </Link>
          )
        })}

      </div>

      {/* ==================================================
          LOGOUT SECTION
      ================================================== */}

      <div className='p-3 border-t border-white/6'>

        <button

          onClick={handleLogout}

          className='
            flex items-center gap-3
            w-full
            px-3 py-2.5
            rounded-md

            /*
              FIX:
              tex-[13px] → text-[13px]
            */
            text-[13px]

            font-medium
            text-slate-400

            hover:text-rose-400
            hover:bg-rose-500/8

            transition-all duration-150
          '
        >

          {/* Logout icon */}
          <LogOutIcon className='w-[17px] h-[17px]'/>

          <span>Log Out</span>

        </button>

      </div>
    </>
  );

  /* ==================================================
     MAIN RETURN
  ================================================== */

  return (
    <>

      {/* ==================================================
          MOBILE MENU BUTTON
      ================================================== */}

      <button

        onClick={() => setMobileOpen(true)}

        className='
          lg:hidden
          fixed top-4 left-4
          z-50
          p-2
          bg-slate-900
          text-white
          rounded-lg
          shadow-lg
          border border-white/10
        '
      >

        <MenuIcon size={20} />

      </button>

      {/* ==================================================
          MOBILE OVERLAY
      ================================================== */}

      {mobileOpen && (

        <div

          className='
            lg:hidden
            fixed inset-0
            bg-black/60
            backdrop-blur-sm
            z-40
          '

          onClick={() => setMobileOpen(false)}
        />

      )}

      {/* ==================================================
          DESKTOP SIDEBAR
      ================================================== */}

      <aside
        className='
          hidden lg:flex
          flex-col
          h-full
          w-[260px]

          bg-linear-to-b
          from-slate-900
          via-slate-900
          to-slate-950

          text-white
          shrink-0

          border-r border-white/4
        '
      >

        {sidebarContent}

      </aside>

      {/* ==================================================
          MOBILE SIDEBAR
      ================================================== */}

      <aside
        className={`
          lg:hidden
          fixed inset-y-0 left-0
          w-72

          bg-linear-to-b
          from-slate-900
          via-slate-900
          to-slate-950

          text-white
          z-50

          flex flex-col

          transform transition-transform
          duration-300

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {sidebarContent}

      </aside>
    </>
  );
};

// Export component
export default Sidebar;


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates responsive application sidebar.
- Supports:
    ✔ Desktop sidebar
    ✔ Mobile sidebar
    ✔ Navigation links
    ✔ User profile
    ✔ Logout functionality

==================================================
2. STATE VARIABLES
==================================================

userName
---------
Stores logged-in user's name.

mobileOpen
-----------
Controls mobile sidebar visibility.

==================================================
3. useLocation()
==================================================

const { pathname } = useLocation()

Purpose:
---------
- Detects current route.
- Highlights active navigation link.

==================================================
4. useEffect()
==================================================

A. Load User Name
------------------
Sets profile name on component load.

B. Auto Close Sidebar
----------------------
Closes mobile sidebar when route changes.

==================================================
5. ROLE-BASED NAVIGATION
==================================================

ADMIN:
-------
✔ Dashboard
✔ Employees
✔ Leave
✔ Payslips
✔ Settings

EMPLOYEE:
----------
✔ Dashboard
✔ Attendance
✔ Leave
✔ Payslips
✔ Settings

==================================================
6. ACTIVE LINK DETECTION
==================================================

pathname.startsWith(item.href)

Purpose:
---------
- Highlights current page.
- Displays active indicator.

==================================================
7. MOBILE SIDEBAR
==================================================

Features:
----------
✔ Hamburger menu
✔ Slide animation
✔ Blur overlay
✔ Close button

==================================================
8. CONDITIONAL RENDERING
==================================================

mobileOpen && (...)

Purpose:
---------
- Show overlay only when sidebar open.

==================================================
9. LOGOUT FUNCTION
==================================================

window.location.href = "/login"

Purpose:
---------
- Redirects user to login page.

==================================================
10. IMPORTANT FIXES
==================================================

A. ROUTE FIX
-------------
"/Settings"
→ "/settings"

B. CLASSNAME FIX
-----------------
text-[13px font-medium
→
text-[13px] font-medium

C. TYPO FIX
------------
tex-[13px]
→
text-[13px]

==================================================
11. RESPONSIVE DESIGN
==================================================

Desktop:
---------
Permanent sidebar

Mobile:
--------
Slide-in sidebar

==================================================
12. COMPONENT FLOW
==================================================

Sidebar Loads
        ↓
User Data Loaded
        ↓
Navigation Rendered
        ↓
Current Route Highlighted
        ↓
User Navigates Pages

==================================================
13. SIDEBAR STRUCTURE
==================================================

-----------------------------------
| Employee MS                     |
| User Profile                    |
-----------------------------------
| Dashboard                       |
| Attendance / Employees          |
| Leave                           |
| Payslips                        |
| Settings                        |
-----------------------------------
| Logout                          |
-----------------------------------

==================================================
14. FINAL OUTPUT
==================================================

✔ Responsive Sidebar
✔ Mobile Navigation
✔ Active Route Highlight
✔ User Profile Card
✔ Logout Button
✔ Smooth Animations
✔ Role-Based Navigation
✔ Modern Dashboard UI

==================================================
*/