// Import React hooks
import {
  useCallback,
  useEffect,
  useState
} from "react"

// Import dummy employee data and department list
import {
  dummyEmployeeData,
  DEPARTMENTS
} from "../assets/assets"

// Import icons
import {
  Plus,
  Search,
  X
} from "lucide-react"

// Import components
import EmployeeCard from "../components/EmployeeCard"
import EmployeeForm from "../components/EmployeeForm"

// Employees page component
const Employees = () => {

  /* ==================================================
     STATE VARIABLES
  ================================================== */

  /*
    Stores employee list
  */
  const [employees, setEmployees] = useState([])

  /*
    Controls loading state
  */
  const [loading, setLoading] = useState(true)

  /*
    Stores search input value
  */
  const [search, setSearch] = useState("")

  /*
    Stores selected department filter
  */
  const [selectedDept, setSelectedDept] = useState("")

  /*
    Stores employee being edited
  */
  const [editEmployee, setEditEmployee] = useState(null)

  /*
    Controls create employee modal
  */
  const [showCreateModel, setShowCreateModel] = useState(false)

  /* ==================================================
     FETCH EMPLOYEES
  ================================================== */

  /*
    useCallback memoizes the function
    to avoid unnecessary recreation.
  */
  const fetchEmployees = useCallback(async () => {

    // Start loading
    setLoading(true)

    /*
      Filter employees by department
    */
    setEmployees(

      dummyEmployeeData.filter((emp) =>

        selectedDept

          ? emp.department === selectedDept

          : emp
      )
    )

    /*
      Simulate API delay
    */
    setTimeout(() => {

      // Stop loading
      setLoading(false)

    }, 1000)

  }, [selectedDept])

  /* ==================================================
     LOAD EMPLOYEES ON COMPONENT MOUNT
  ================================================== */

  useEffect(() => {

    fetchEmployees()

    /* ==================================================
       IMPORTANT FIX
    ==================================================

       Current:
       --------
       useEffect(()=>{ fetchEmployees() }, [])

       Problem:
       --------
       selectedDept changes won't trigger refresh.

       Correct:
       --------
       useEffect(() => {
         fetchEmployees()
       }, [fetchEmployees])

    ================================================== */

  }, [fetchEmployees])

  /* ==================================================
     SEARCH FILTER
  ================================================== */

  /*
    Filters employees by:
    - first name
    - last name
    - position
  */
  const filtered = employees.filter((emp) =>

    `${emp.firstName}
     ${emp.lastName}
     ${emp.position}`

      .toLowerCase()

      .includes(search.toLowerCase())
  )

  return (

    /*
      Main container
    */
    <div className="animate-fade-in">

      {/* ==================================================
          PAGE HEADER
      ================================================== */}

      <div
        className='
          flex flex-col sm:flex-row

          justify-between
          items-start sm:items-center

          gap-4
          mb-8
        '
      >

        {/* Title section */}
        <div>

          <h1 className='page-title'>

            Employees

          </h1>

          <p className='page-subtitle'>

            Manage your team members

          </p>

        </div>

        {/* Add employee button */}
        <button

          onClick={() =>
            setShowCreateModel(true)
          }

          className='
            btn-primary

            flex items-center gap-2

            w-full sm:w-auto

            justify-center
          '
        >

          <Plus size={16}/>

          Add Employee

        </button>

      </div>

      {/* ==================================================
          SEARCH & FILTER SECTION
      ================================================== */}

      <div
        className='
          flex flex-col sm:flex-row
          gap-3
          mb-6
        '
      >

        {/* ================= SEARCH INPUT ================= */}

        <div className='relative flex-1'>

          {/* Search icon */}
          <Search
            className='
              absolute
              left-3.5 top-1/2

              transform -translate-y-1/2

              text-slate-400

              w-4 h-4
            '
          />

          {/* Search input */}
          <input

            type="text"

            placeholder="Search employees...."

            className='w-full pl-10'

            onChange={(e) =>
              setSearch(e.target.value)
            }

            value={search}
          />

        </div>

        {/* ================= DEPARTMENT FILTER ================= */}

        <select

          value={selectedDept}

          onChange={(e) =>
            setSelectedDept(e.target.value)
          }

          className='max-w-40'
        >

          {/* Default option */}
          <option value="">

            All Departments

          </option>

          {/* Dynamic department options */}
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

      {/* ==================================================
          EMPLOYEE CARDS SECTION
      ================================================== */}

      {
        loading ? (

          /*
            Loading spinner
          */
          <div className='flex justify-center p-12'>

            <div
              className='
                animate-spin

                h-8 w-8

                border-2
                border-indigo-600
                border-t-transparent

                rounded-full
              '
            />

          </div>

        ) : (

          /*
            Employee cards grid
          */
          <div
            className='
              grid

              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4

              gap-4 sm:gap-5
            '
          >

            {
              filtered.length === 0 ? (

                /*
                  Empty state
                */
                <p
                  className='
                    col-span-full

                    text-center
                    py-16

                    text-slate-400

                    bg-white
                    rounded-2xl

                    border border-dashed
                    border-slate-200
                  '
                >

                  No employees found

                </p>

              ) : (

                /*
                  Generate employee cards
                */
                filtered.map((emp) => (

                  <EmployeeCard

                    key={emp.id}

                    employee={emp}

                    onDelete={fetchEmployees}

                    onEdit={(e) =>
                      setEditEmployee(e)
                    }
                  />
                ))
              )
            }

          </div>
        )
      }

      {/* ==================================================
          CREATE EMPLOYEE MODAL
      ================================================== */}

      {showCreateModel && (

        <div

          className='
            fixed inset-0
            z-50

            flex items-start justify-center

            p-4

            overflow-auto

            bg-black/40
            backdrop-blur-sm
          '

          /*
            Close modal on outside click
          */
          onClick={() =>
            setShowCreateModel(false)
          }
        >

          {/* Background overlay */}
          <div className='fixed inset-0'/>

          {/* Modal container */}
          <div

            className='
              relative

              bg-white

              rounded-2xl
              shadow-2xl

              w-full
              max-w-3xl

              my-8

              animate-fade-in
            '

            /*
              Prevent modal close
              when clicking inside
            */
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* Modal header */}
            <div
              className='
                flex items-center
                justify-between

                p-6 pb-0
              '
            >

              <div>

                <h2
                  className='
                    text-lg
                    font-semibold
                    text-slate-900
                  '
                >

                  Add New Employee

                </h2>

                <p
                  className='
                    text-sm
                    text-slate-500
                    mt-0.5
                  '
                >

                  Create a user account
                  and employee profile

                </p>

              </div>

              {/* Close button */}
              <button

                onClick={() =>
                  setShowCreateModel(false)
                }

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

            {/* Form section */}
            <div className='p-6'>

              <EmployeeForm

                onSuccess={() => {

                  /*
                    FIX:
                    Better to use false
                    instead of null
                  */
                  setShowCreateModel(false)

                  fetchEmployees()
                }}

                onCancel={() =>
                  setShowCreateModel(false)
                }
              />

            </div>

          </div>

        </div>
      )}

      {/* ==================================================
          EDIT EMPLOYEE MODAL
      ================================================== */}

      {editEmployee && (

        <div

          className='
            fixed inset-0

            /*
              FIX:
              z-0 can cause overlay issues.
              Use z-50 instead.
            */
            z-50

            flex items-start justify-center

            p-4

            overflow-y-auto

            bg-black/40
            backdrop-blur-sm
          '

          onClick={() =>
            setEditEmployee(null)
          }
        >

          {/* Modal container */}
          <div

            className='
              relative

              bg-white

              rounded-2xl
              shadow-2xl

              w-full
              max-w-3xl

              my-8

              animate-fade-in
            '

            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* Modal header */}
            <div
              className='
                flex items-center
                justify-between

                p-6 pb-0
              '
            >

              <div>

                <h2
                  className='
                    text-lg
                    font-semibold
                    text-slate-900
                  '
                >

                  Edit Employee

                </h2>

                <p
                  className='
                    text-sm
                    text-slate-500
                    mt-0.5
                  '
                >

                  Update employee details

                </p>

              </div>

              {/* Close button */}
              <button

                onClick={() =>
                  setEditEmployee(null)
                }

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

            {/* Form section */}
            <div className='p-6'>

              <EmployeeForm

                initialData={editEmployee}

                onSuccess={() => {

                  setEditEmployee(null)

                  fetchEmployees()
                }}

                onCancel={() =>
                  setEditEmployee(null)
                }
              />

            </div>

          </div>

        </div>
      )}

    </div>
  )
}

// Export component
export default Employees


/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Employee management page.
- Allows admins to:
    ✔ View employees
    ✔ Search employees
    ✔ Filter by department
    ✔ Add employees
    ✔ Edit employees

==================================================
2. STATE VARIABLES
==================================================

employees
-----------
Stores employee list.

loading
---------
Controls loading spinner.

search
--------
Stores search query.

selectedDept
--------------
Stores department filter.

editEmployee
--------------
Stores employee being edited.

showCreateModel
----------------
Controls create modal visibility.

==================================================
3. DATA FETCHING
==================================================

fetchEmployees()

Purpose:
---------
✔ Filters employees
✔ Simulates API request
✔ Updates employee state

==================================================
4. SEARCH FUNCTIONALITY
==================================================

Filters employees using:
-------------------------
✔ First Name
✔ Last Name
✔ Position

==================================================
5. DEPARTMENT FILTER
==================================================

selectedDept

Purpose:
---------
- Filters employees by department.

==================================================
6. CONDITIONAL RENDERING
==================================================

A. LOADING STATE
-----------------
Shows spinner.

B. EMPTY STATE
----------------
Shows:
"No employees found"

C. EMPLOYEE GRID
-----------------
Displays employee cards.

==================================================
7. MODALS
==================================================

A. CREATE EMPLOYEE MODAL
-------------------------
Opens EmployeeForm.

B. EDIT EMPLOYEE MODAL
-----------------------
Loads EmployeeForm with initialData.

==================================================
8. IMPORTANT FIXES
==================================================

A. useEffect FIX
----------------
Added:
--------
[fetchEmployees]

Reason:
--------
Ensures department filter refreshes correctly.

B. MODAL STATE FIX
------------------
Current:
--------
setShowCreateModel(null)

Correct:
--------
setShowCreateModel(false)

C. z-index FIX
--------------
Current:
--------
z-0

Correct:
--------
z-50

==================================================
9. RESPONSIVE DESIGN
==================================================

✔ Responsive grid
✔ Responsive header
✔ Scrollable modals
✔ Mobile-friendly filters

==================================================
10. COMPONENT FLOW
==================================================

Employees Page Loads
        ↓
fetchEmployees() Runs
        ↓
Loading Spinner Displays
        ↓
Employees Loaded
        ↓
Search & Filters Applied
        ↓
Employee Cards Rendered

==================================================
11. USER ACTION FLOW
==================================================

Add Employee:
--------------
Click Button
    ↓
Modal Opens
    ↓
Form Submitted
    ↓
Employee List Refreshes

Edit Employee:
---------------
Click Edit
    ↓
Edit Modal Opens
    ↓
Form Submitted
    ↓
Employee List Refreshes

==================================================
12. FINAL OUTPUT
==================================================

✔ Employee Dashboard
✔ Search Functionality
✔ Department Filtering
✔ Add Employee Modal
✔ Edit Employee Modal
✔ Responsive Employee Grid
✔ Loading Spinner
✔ Empty State UI
✔ Smooth Modal Animations

==================================================
*/