import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { dummyPayslipData } from "../assets/assets";
import Loading from "../components/Loading";
import { format } from "date-fns";

const PrintPaySlip = () => {
  // Get payslip ID from URL
  const { id } = useParams();

  // State variables
  const [payslip, setPayslip] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch payslip data
  useEffect(() => {
    // Find matching payslip
    setPayslip(
      dummyPayslipData.find(
        (slip) => slip._id === id
      )
    );

    // Simulate API loading
    setTimeout(() => {
      setLoading(false);
    }, 1000);

  }, [id]);

  // Loading state
  if (loading) return <Loading />;

  // Error state
  if (!payslip) {
    return (
      <p className="text-center py-12 text-slate-400">
        Payslip not found
      </p>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white animate-fade-in">

      {/* Header */}
      <div className="text-center border-b border-slate-200 pb-6 mb-8">

        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          PAYSLIP
        </h1>

        <p className="text-slate-500 text-sm mt-1">
          {format(
            new Date(
              payslip.year,
              payslip.month - 1
            ),
            "MMMM yyyy"
          )}
        </p>

      </div>

      {/* Employee Details */}
      <div className="grid grid-cols-2 gap-6 mb-8">

        {/* Employee Name */}
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
            Employee Name
          </p>

          <p className="font-semibold text-slate-900">
            {payslip.employee?.firstName}{" "}
            {payslip.employee?.lastName}
          </p>
        </div>

        {/* Position */}
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
            Position
          </p>

          <p className="font-semibold text-slate-900">
            {payslip.employee?.position}
          </p>
        </div>

        {/* Email */}
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
            Email
          </p>

          <p className="font-semibold text-slate-900">
            {payslip.employee?.email}
          </p>
        </div>

        {/* Period */}
        <div>
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">
            Period
          </p>

          <p className="font-semibold text-slate-900">
            {format(
              new Date(
                payslip.year,
                payslip.month - 1
              ),
              "MMMM yyyy"
            )}
          </p>
        </div>

      </div>

      {/* Salary Table */}
      <div className="rounded-xl border border-slate-200 overflow-hidden mb-8">

        <table className="w-full text-sm">

          {/* Table Header */}
          <thead>
            <tr className="bg-slate-50">

              <th className="text-left py-3 px-4 text-xs text-slate-500 uppercase tracking-wider">
                Description
              </th>

              <th className="text-right py-3 px-4 text-xs text-slate-500 uppercase tracking-wider">
                Amount
              </th>

            </tr>
          </thead>

          {/* Table Body */}
          <tbody>

            {/* Basic Salary */}
            <tr className="border-t border-slate-100">

              <td className="py-3 px-4 text-slate-400">
                Basic Salary
              </td>

              <td className="text-right py-3 px-4 text-slate-900 font-medium">
                ${payslip.basicSalary?.toLocaleString()}
              </td>

            </tr>

            {/* Allowances */}
            <tr className="border-t border-slate-100">

              <td className="py-3 px-4 text-slate-400">
                Allowances
              </td>

              <td className="text-right py-3 px-4 text-slate-900 font-medium">
                +${payslip.allowances?.toLocaleString()}
              </td>

            </tr>

            {/* Deductions */}
            <tr className="border-t border-slate-100">

              <td className="py-3 px-4 text-slate-400">
                Deductions
              </td>

              <td className="text-right py-3 px-4 text-slate-900 font-medium">
                -${payslip.deductions?.toLocaleString()}
              </td>

            </tr>

            {/* Net Salary */}
            <tr className="border-t-2 border-slate-200 bg-slate-50">

              <td className="py-4 px-4 font-bold text-slate-900">
                Net Salary
              </td>

              <td className="text-right py-4 px-4 font-bold text-slate-900 text-lg">
                ${payslip.netSalary?.toLocaleString()}
              </td>

            </tr>

          </tbody>

        </table>

      </div>

      {/* Print Button */}
      <div className="text-center">

        <button
          className="btn-primary print:hidden"
          onClick={() => window.print()}
        >
          Print Payslip
        </button>

      </div>

    </div>
  );
};

export default PrintPaySlip;

/*
==================================================
FINAL SUMMARY
==================================================

1. PURPOSE
--------------------------------------------------
- Displays printable employee payslip.
- Includes:
  ✔ Employee details
  ✔ Salary breakdown
  ✔ Net salary
  ✔ Print functionality

==================================================
2. useParams()
==================================================

const { id } = useParams();

Purpose:
---------
- Gets payslip ID from URL.

Example:
---------
/print/payslips/123

==================================================
3. STATE VARIABLES
==================================================

payslip
--------
Stores selected payslip data.

loading
--------
Controls loading spinner.

==================================================
4. DATA FETCHING
==================================================

useEffect(() => {
  ...
}, [id])

Purpose:
---------
✔ Finds matching payslip
✔ Simulates API delay
✔ Updates state

==================================================
5. LOADING STATE
==================================================

if (loading) return <Loading />

Purpose:
---------
- Shows spinner while loading.

==================================================
6. ERROR HANDLING
==================================================

if (!payslip)

Displays:
-----------
"Payslip not found"

==================================================
7. EMPLOYEE INFORMATION
==================================================

Displays:
-----------
✔ Employee Name
✔ Position
✔ Email
✔ Pay Period

==================================================
8. DATE FORMATTING
==================================================

format(
  new Date(year, month-1),
  "MMMM yyyy"
)

Example:
---------
January 2026

==================================================
9. SALARY TABLE
==================================================

Displays:
-----------
✔ Basic Salary
✔ Allowances
✔ Deductions
✔ Net Salary

==================================================
10. NUMBER FORMATTING
==================================================

toLocaleString()

Example:
---------
5000 → 5,000

==================================================
11. PRINT FUNCTION
==================================================

window.print()

Purpose:
---------
- Opens browser print dialog.

==================================================
12. PRINT OPTIMIZATION
==================================================

print:hidden

Purpose:
---------
- Hides button while printing.

==================================================
13. PAGE FLOW
==================================================

Page Loads
    ↓
Get Payslip ID
    ↓
Find Matching Payslip
    ↓
Loading Spinner
    ↓
Render Payslip
    ↓
User Clicks Print

==================================================
14. FINAL OUTPUT
==================================================

✔ Printable Payslip
✔ Employee Details
✔ Salary Breakdown
✔ Net Salary Summary
✔ Print Button
✔ Responsive Layout
✔ Loading State
✔ Error Handling

==================================================
*/