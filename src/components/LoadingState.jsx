import React from 'react'

function LoadingState() {
  return (
    <div className="space-y-3">
      {
        [1,2,3].map(item=>(
          <div 
          key={item}
          className='rounded-xl border bg-white p-5 animate-pulse'>
      <div className="w-1/2 rounded bg-gray-200 h-4"></div>
      <div className="mt-3 w-full rounded bg-gray-100 h-3"></div>
      <div className="w-1/3 mt-3  rounded bg-gray-100 h-3"></div>
    </div>
        ))
      }
    </div>
  )
}

export default LoadingState