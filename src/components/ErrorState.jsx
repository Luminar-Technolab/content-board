import { AlertCircle } from 'lucide-react'
import React from 'react'

function ErrorState({onRetry}) {
  return (
    <div className='rounded-xl border border-red-200 bg-red-50 p-8 text-center'>
      <AlertCircle size={35} className='mx-auto text-red-500'/>
      <h3 className="mt-3 font-bold text-gray-800">
        Something Went Wrong!
      </h3>
      <p className="mt-2 text-sm text-gray-500">
        Unable to load content. Please try again.
      </p>
      <button onClick={onRetry} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700">
        Retry
      </button>
    </div>
  )
}

export default ErrorState