import { format } from 'date-fns'
import { Download } from 'lucide-react'
import React from 'react'

const PaySlipList = ({payslips, isAdmin}) => {
  return (
    <div className='card overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='table-modern'>
              <thead>
                <tr>
                  {isAdmin && <th>Employee</th>}
                  <th>Period</th>
                  <th>Basic Salary</th>
                  <th>Net Salary</th>
                  <th className='text-center'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {payslips.length === 0 ? (
                  <tr>
                    <td colSpan={isAdmin ? 6 : 4} className='text-center py-12 text-slate-400'>
                      No payslips found
                    </td>
                  </tr>
                ) : (
                  payslips.map((payslip)=>{
                   
                    return(
                      <tr key={payslip._id || payslip.id}>
                        {isAdmin && (
                            <td className='text-slate-900'>
                                {payslip.employee?.firstName}
                                {payslip.employee?.lastName}
                            </td>
                        )}
                        <td className='text-slate-500'>
                         {format(new Date(payslip.year, payslip.month-1), "MMMM yyyy")}
                        </td>
                        <td className='text-slate-500'>
                          ${payslip.basicSalary?.toLocaleString()}
                        </td>
                         <td className='text-slate-800 font-medium'>
                          ${payslip.netSalary?.toLocaleString()}
                        </td>
                        <td className='text-center'>
                          <button onClick={()=>window.open(`/print/payslips/${payslips._id || payslip.id}`)} className='inline-flex items-center px-3 py-1.5 text-xs font-medium rounded text-blue-600 bg-blue-50
                          hover:bg-blue-100 transition-colors ring-1 ring-blue-600/10'>
                            <Download className='w-3 h-3 mr-1.5'/> Download
                          </button>
                        </td>
                       
                        {isAdmin && (
                            <td>
                                {payslip.status === "PENDING" && (
                                    <div className='flex justify-center gap-2'>
                                        <button disabled={!!processing} onClick={()=>handleStatusUpdate(payslip._id, "APPROVED" || leave.id)} className='p-1.5 rounded-md bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors'>
                                            {processing === (payslip._id || payslip.id) ? <Loader2 /> : <Check className='w-4 h-4'/>}
                                        </button>
                                        <button onClick={()=>handleStatusUpdate(payslip._id, "REJECTED" || payslip.id)} disabled={!!processing} className='p-1.5 rounded-md bg-emerald-50 text-rose-600 hover:bg-rose-100 transition-colors'>
                                            {processing === (payslip._id || payslip.id) ? <Loader2 /> : <X className='w-4 h-4'/>}
                                        </button>
                                    </div>
                                )}
                            </td>
                        )}
                        
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
  )
}

export default PaySlipList
