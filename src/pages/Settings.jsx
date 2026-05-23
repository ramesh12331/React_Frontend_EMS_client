import { useEffect, useState } from "react"
import { dummyProfileData } from "../assets/assets"
import Loading from "../components/Loading"
import { Lock } from "lucide-react"
import ProfileForm from "../components/ProfileForm"
import ChangePasswordModal from "../components/ChangePasswordModal"

const Settings = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showPasswordModal, setShowPasswordModal] = useState(false)

  // Fetch profile data
  const fetchProfile = async () => {
    setProfile(dummyProfileData)

    // Simulate API delay
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  // Load profile on component mount
  useEffect(() => {
    fetchProfile()
  }, [])

  // Show loading spinner while fetching data
  if (loading) return <Loading/>

  return (
    <div className="animate-fade-in">

      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Form */}
      {profile && (
        <ProfileForm
          initialData={profile}
          onSuccess={fetchProfile}
        />
      )}

      {/* Password Settings Card */}
      <div className="card max-w-md p-6 flex items-center justify-between">

        {/* Left Section */}
        <div className="flex items-center gap-3">

          {/* Lock Icon */}
          <div className="p-2.5 bg-slate-100 rounded-lg">
            <Lock className="w-5 h-5 text-slate-600"/>
          </div>

          {/* Text Content */}
          <div>
            <p className="font-medium text-slate-900">
              Password
            </p>

            <p className="text-sm text-slate-500">
              Update your account password
            </p>
          </div>
        </div>

        {/* Change Password Button */}
        <button
          onClick={() => setShowPasswordModal(true)}
          className="btn-secondary text-sm"
        >
          Change
        </button>
      </div>

      {/* Change Password Modal */}
      <ChangePasswordModal
        open={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />

    </div>
  )
}

export default Settings

/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Settings page for user account management.
- Allows users to:
  ✔ View profile information
  ✔ Update profile details
  ✔ Change account password

==================================================
2. STATE VARIABLES
==================================================

profile
--------
Stores user profile data.

loading
--------
Controls loading spinner visibility.

showPasswordModal
-----------------
Controls password modal visibility.

==================================================
3. fetchProfile()
==================================================

Purpose:
---------
✔ Loads profile data
✔ Simulates API request delay
✔ Updates loading state

==================================================
4. useEffect()
==================================================

useEffect(() => {
  fetchProfile()
}, [])

Purpose:
---------
- Runs once when component mounts.
- Loads profile data automatically.

==================================================
5. LOADING STATE
==================================================

if (loading) return <Loading/>

Purpose:
---------
- Shows loading spinner while profile loads.

==================================================
6. PROFILE FORM
==================================================

<ProfileForm
  initialData={profile}
  onSuccess={fetchProfile}
/>

Purpose:
---------
✔ Displays profile details
✔ Allows profile updates
✔ Refreshes data after update

==================================================
7. PASSWORD CARD
==================================================

Contains:
-----------
✔ Lock icon
✔ Password label
✔ Description
✔ Change button

==================================================
8. CHANGE PASSWORD MODAL
==================================================

<ChangePasswordModal
  open={showPasswordModal}
  onClose={() => setShowPasswordModal(false)}
/>

Purpose:
---------
✔ Opens password update popup
✔ Allows password changes
✔ Closes modal on action

==================================================
9. BUTTON FUNCTIONALITY
==================================================

Change Button:
---------------
setShowPasswordModal(true)

Purpose:
---------
- Opens password modal.

==================================================
10. CONDITIONAL RENDERING
==================================================

A. LOADING STATE
----------------
Displays spinner.

B. PROFILE FORM
----------------
Only renders if profile exists.

==================================================
11. PAGE FLOW
==================================================

Settings Page Loads
        ↓
fetchProfile() Runs
        ↓
Loading Spinner Appears
        ↓
Profile Data Loaded
        ↓
Settings UI Displays
        ↓
User Opens Password Modal

==================================================
12. COMPONENTS USED
==================================================

A. Loading
-----------
Loading spinner component.

B. ProfileForm
---------------
User profile form.

C. ChangePasswordModal
-----------------------
Password update popup.

==================================================
13. TAILWIND CLASSES USED
==================================================

animate-fade-in   → Smooth page animation
page-header       → Header styling
card              → Card UI container
btn-secondary     → Styled button

==================================================
14. FINAL OUTPUT
==================================================

✔ Settings Dashboard
✔ Profile Management
✔ Password Change Modal
✔ Loading Spinner
✔ Responsive Layout
✔ Clean UI Design
✔ Animated Components

==================================================
*/
