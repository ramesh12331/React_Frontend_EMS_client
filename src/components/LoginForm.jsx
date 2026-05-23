// Import Link component for navigation between routes
import { Link } from "react-router-dom";

// Import left-side login UI component
import LoginLeftSide from "./LoginLeftSide";

// Import icons from lucide-react
import {
  ArrowLeftIcon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
} from "lucide-react";

// Import useState hook for state management
import { useState } from "react";

// LoginForm component
// Receives props:
// role      → admin or employee
// title     → heading text
// subtitle  → small description text
const LoginForm = ({ role, title, subtitle }) => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  // Stores email input value
  const [email, setEmail] = useState("");

  // Stores password input value
  const [password, setPassword] = useState("");

  // Controls password visibility
  const [showPassword, setShowpassword] = useState(false);

  // Stores error messages
  const [error, setError] = useState("");

  // Controls loading spinner state
  const [loading, setLoading] = useState(false);

  /* ==================================================
     FORM SUBMIT FUNCTION
  ================================================== */

  const handleSubmit = async (e) => {

    // Prevents page refresh
    e.preventDefault();

    /*
      Future login logic goes here:
      - API calls
      - Authentication
      - Validation
      - Token handling
    */
  };

  return (

    /*
      Main layout container

      min-h-screen → Full screen height
      flex         → Flexbox layout
      md:flex-row  → Row layout on desktop
    */
    <div className="min-h-screen flex flex-col md:flex-row">

      {/* Left-side branding section */}
      <LoginLeftSide />

      {/* Right-side login form section */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">

        {/* Form container */}
        <div className="w-full max-w-md animate-fade-in">

          {/* ================= BACK BUTTON ================= */}
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transition-colors"
          >

            {/* Back arrow icon */}
            <ArrowLeftIcon size={16} />

            {/* Back text */}
            Back to portals

          </Link>

          {/* ================= HEADER SECTION ================= */}
          <div className="mb-8">

            {/* Dynamic title */}
            <h1 className="text-2xl sm:text-3xl font-medium text-zinc-800">
              {title}
            </h1>

            {/* Dynamic subtitle */}
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              {subtitle}
            </p>

          </div>

          {/* ================= ERROR MESSAGE ================= */}
          {error && (

            /*
              Shows only if error exists
            */
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-xl flex items-start gap-3">

              {/* Small red dot */}
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0"/>

              {/* Error text */}
              {error}

            </div>
          )}

          {/* ================= LOGIN FORM ================= */}
          <form
            className="space-y-5"
            onSubmit={handleSubmit}
          >

            {/* ==================================================
                EMAIL INPUT
            ================================================== */}
            <div>

              {/* Email label */}
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email address
              </label>

              {/* Email input field */}
              <input
                type="email"
                value={email}

                // Updates email state
                onChange={(e) => setEmail(e.target.value)}

                required

                placeholder="john@example.com"

                className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

            </div>

            {/* ==================================================
                PASSWORD INPUT
            ================================================== */}
            <div>

              {/* Password label */}
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              {/* Relative container for eye icon */}
              <div className="relative">

                {/* Password input */}
                <input

                  /*
                    Toggle between:
                    text      → visible password
                    password  → hidden password
                  */
                  type={showPassword ? "text" : "password"}

                  value={password}

                  // Updates password state
                  onChange={(e) => setPassword(e.target.value)}

                  required

                  placeholder="•••••••••••••"

                  className="w-full px-4 py-3 border border-slate-300 rounded-md pr-11 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                {/* Show/Hide password button */}
                <button
                  type="button"

                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"

                  // Toggle password visibility
                  onClick={() => setShowpassword(!showPassword)}
                >

                  {/* Conditional rendering of icons */}
                  {showPassword ? (
                    <EyeOffIcon size={18} />
                  ) : (
                    <EyeIcon size={18} />
                  )}

                </button>

              </div>
            </div>

            {/* ==================================================
                SUBMIT BUTTON
            ================================================== */}
            <button

              type="submit"

              // Disable button while loading
              disabled={loading}

              className="
                w-full py-3
                bg-linear-to-r from-indigo-600 to-indigo-500
                text-white rounded-md text-sm font-semibold
                hover:from-indigo-700 hover:to-indigo-600
                disabled:opacity-50
                transition-all duration-200
                shadow-lg shadow-indigo-500/25
                active:scale-[0.98]
                flex items-center justify-center
              "
            >

              {/* Loading spinner */}
              {loading && (
                <Loader2Icon className="animate-spin h-4 w-4 mr-2"/>
              )}

              {/* Button text */}
              Sign in

            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

// Export LoginForm component
export default LoginForm;


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Creates reusable login form component.
- Used for:
    ✔ Admin login
    ✔ Employee login

==================================================
2. PROPS USED
==================================================

role
-----
Determines login type:
- admin
- employee

title
------
Displays page heading.

subtitle
---------
Displays small description text.

==================================================
3. STATE VARIABLES
==================================================

email
------
Stores email input value.

password
---------
Stores password input value.

showPassword
-------------
Controls password visibility.

error
------
Stores error messages.

loading
--------
Controls loading spinner state.

==================================================
4. handleSubmit()
==================================================

Purpose:
---------
Handles form submission.

Current Behavior:
-----------------
- Prevents page reload using:
    e.preventDefault()

Future Use:
-----------
- API requests
- Authentication
- Validation
- JWT token handling

==================================================
5. CONDITIONAL RENDERING
==================================================

ERROR MESSAGE:
---------------
{error && (...)}

- Displays error only if error exists.

PASSWORD ICON:
---------------
showPassword
  ? EyeOffIcon
  : EyeIcon

- Dynamically changes icon.

LOADING SPINNER:
----------------
{loading && <Loader2Icon/>}

- Spinner appears during login process.

==================================================
6. PASSWORD TOGGLE
==================================================

onClick={() => setShowpassword(!showPassword)}

If hidden:
-----------
type="password"

If visible:
------------
type="text"

==================================================
7. FORM FLOW
==================================================

User Types Email
        ↓
Email State Updates

User Types Password
        ↓
Password State Updates

User Clicks Eye Icon
        ↓
Password Visibility Toggles

User Clicks Sign In
        ↓
handleSubmit() Executes

==================================================
8. TAILWIND CLASSES USED
==================================================

flex                 → Flexbox layout
min-h-screen         → Full height
rounded-md           → Rounded corners
focus:ring-2         → Focus ring effect
transition-all       → Smooth animation
hover:text-slate-600 → Hover effect
animate-spin         → Spinner rotation

==================================================
9. RESPONSIVE DESIGN
==================================================

Mobile:
--------
Vertical layout

Desktop:
---------
Left section + Right section

==================================================
10. COMPONENT STRUCTURE
==================================================

LoginForm
│
├── LoginLeftSide
│
└── Right Section
    │
    ├── Back Button
    ├── Title & Subtitle
    ├── Error Message
    ├── Email Input
    ├── Password Input
    └── Sign In Button

==================================================
11. FINAL OUTPUT
==================================================

✔ Login Form
✔ Email Input
✔ Password Input
✔ Show/Hide Password
✔ Error Handling
✔ Loading Spinner
✔ Navigation Back Button
✔ Responsive Design
✔ Smooth Animations

==================================================
*/