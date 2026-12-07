import React from 'react'

function StatusCard({title,value}) {
  return (
    <div className='rounded-xl border bg-white p-5 shadow-sm' >
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="mt-2 text-3xl font-bold text-gray-800">{value}</h2>
    </div>
  )
}

export default StatusCard