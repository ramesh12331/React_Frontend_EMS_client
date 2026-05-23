// Import StrictMode from React.
// StrictMode helps detect potential problems in the app during development.
import { StrictMode } from 'react'

// Import createRoot from ReactDOM.
// createRoot is used to create the root of the React application.
import { createRoot } from 'react-dom/client'

// Import global CSS styles for the application.
import './index.css'

// Import the main App component.
import App from './App.jsx'

// Import BrowserRouter from react-router-dom.
// BrowserRouter enables routing/navigation in the React app.
import { BrowserRouter } from 'react-router-dom'

// Find the HTML element with id="root"
// and render the React application inside it.
createRoot(document.getElementById('root')).render(

  // StrictMode wraps the app to enable additional checks and warnings.
  <StrictMode>

    {/* BrowserRouter enables page navigation without full page reload */}
    <BrowserRouter>

      {/* Main application component */}
      <App />

    </BrowserRouter>

  </StrictMode>,
)

/*
========================================
FINAL SUMMARY
========================================

1. StrictMode
   - Used for highlighting potential issues in development.
   - Helps developers write safer React code.

2. createRoot()
   - Creates the main React rendering root.
   - Connects React with the HTML element having id="root".

3. index.css
   - Applies global styles across the application.

4. App Component
   - Represents the main UI of the application.

5. BrowserRouter
   - Enables client-side routing in React.
   - Allows navigation between pages without refreshing the browser.

6. render()
   - Displays the React application inside the browser window.

FLOW OF EXECUTION:
HTML root element
   ↓
createRoot()
   ↓
StrictMode
   ↓
BrowserRouter
   ↓
App Component
   ↓
Displayed in Browser

*/