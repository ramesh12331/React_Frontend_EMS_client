// Import Outlet from react-router-dom.
// Outlet is used to render nested child routes.
import { Outlet } from "react-router-dom"

// Import Sidebar component.
import Sidebar from "../components/Sidebar"

// Layout component
const Layout = () => {
  return (

    /*
      Main container:
      - flex           → Places Sidebar and Main content side by side
      - h-screen       → Makes layout full screen height
      - bg-linear...   → Adds gradient background styling
    */
    <div className="flex h-screen bg-linear-to-br from-slate-50 via-white to-indigo-50/30">

      {/* Sidebar section */}
      <Sidebar/>

      {/* Main content area */}
      <main className="flex-1 overflow-y-auto">

        {/*
          Inner content container
          
          p-4            → Small screen padding
          pt-16          → Top padding
          sm:p-6         → Medium screen padding
          lg:p-8         → Large screen padding
          max-w-400      → Maximum width for content
          mx-auto        → Centers content horizontally
        */}
        <div className="p-4 pt-16 sm:p-6 lg:p-8 max-w-400 mx-auto">

          {/* 
            Outlet renders child routes dynamically.
            
            Example:
            If current route is /dashboard,
            Dashboard component will render here.
          */}
          <Outlet/>

        </div>
      </main>
    </div>
  )
}

// Export Layout component
export default Layout


/*
==================================================
FINAL SUMMARY
==================================================

1. Layout Component
   - Provides the common structure for application pages.
   - Used as a wrapper for nested routes.

2. Sidebar
   - Displays navigation links/menu.
   - Stays visible across all main pages.

3. Main Section
   - Displays page content dynamically.

4. Outlet
   - Special React Router component.
   - Renders child route components inside Layout.

==================================================
HOW OUTLET WORKS
==================================================

Route Structure:

<Route element={<Layout/>}>
    <Route path='/dashboard' element={<Dashboard/>}/>
</Route>

FLOW:

Layout Component
      ↓
Sidebar Displays
      ↓
Outlet Detects Active Route
      ↓
Dashboard Component Renders Inside Outlet

==================================================
LAYOUT STRUCTURE
==================================================

---------------------------------
| Sidebar | Main Content Area   |
|          |                    |
|          |   Outlet Content   |
|          |                    |
---------------------------------

==================================================
TAILWIND CLASSES USED
==================================================

flex            → Horizontal layout
h-screen        → Full screen height
flex-1          → Takes remaining width
overflow-y-auto → Enables vertical scrolling
mx-auto         → Centers content
p-4 / p-6 / p-8 → Responsive padding

==================================================
*/