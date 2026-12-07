import { Calendar, Eye, Tag, User, X } from 'lucide-react'
import React from 'react'

function ContentDetails({item,onClose}) {
  return (
   <>
      {
        !item?
        <div className='flex min-h-80 items-center justify-center rounded-xl border border-dashed bg0white text-gray-400'>Select a content card to see its details.</div>
        :
        <div className=' rounded-xl border border-gray-200 bg-white p-5 shadow-sm'>
        <div className="mb-5 flex items-center justify-between">
          <h2 className='font-bold text-gray-800'>Content Details</h2>
          <button>
            <X size={20} className='text-gray-400' onClick={onClose}/>
          </button>
        </div>
        <h3 className="text-xl font-bold text-gray-800">{item?.title}</h3>
        <p className="mt-3 text-sm leading-6 text-gray-500">{item?.description}</p>
        <div className="mt-6 space-y-4 border-t pt-5">
            <DetailRow icon={<User size={17}/>} label="Author" value={item?.author}/>
            <DetailRow icon={<Tag size={17}/>} label="Category" value={item?.category}/>
            <DetailRow icon={<Calendar size={17}/>} label="Published Date" value={item?.date}/>
            <DetailRow icon={<Eye size={17}/>} label="Views" value={item?.views}/>
            <DetailRow icon={<Tag size={17}/>} label="Status" value={item?.status}/>
  
        </div>
        </div>
      }
   </>
  )
}

function DetailRow({icon,label,value}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <div className="flex items-center gap-2 text-gray-400"> 
        {icon}
        {label}
      </div>
      <span className="font-medium text-gray-800">
        {value}
      </span>
    </div>
  )
}

export default ContentDetails