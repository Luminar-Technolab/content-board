import { Eye, GripVertical } from 'lucide-react'
import React from 'react'

function ContentCard() {
  return (
    <div className='flex items-center gap-4 rounded-xl border p-4 bg-white shadow-sm transition hover:shadow-md border-gray-200'>
      <button className="text-gray-400 cursor-grab active:cursor-grabbing">
        <GripVertical size={22}/>
      </button>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-800">
          title
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          description
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <span>By author</span>
          <span>date</span>
          <span className="flex items-center gap-1">
            <Eye size={14}/>
            views
          </span>
        </div>
        
      </div>
      <span className='rounde-full px-3 py-1 text-sm font-medium whitespace-nowrap'>
          status
        </span>
    </div>
  )
}

export default ContentCard