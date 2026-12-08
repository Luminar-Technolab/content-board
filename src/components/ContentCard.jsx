import { useSortable } from '@dnd-kit/sortable'
import { Eye, GripVertical } from 'lucide-react'
import React from 'react'
import { CSS } from '@dnd-kit/utilities'

function ContentCard({item,selected,onSelect}) {

  const {setNodeRef, transform,transition,isDragging,attributes,listeners} = useSortable({id:item.id})
  
  const style ={
    transform:CSS.Transform.toString(transform),
    transition
  }

const statusTheme={
  Published:'bg-green-100 text-green-700',
  Draft:'bg-gray-100 text-gray-700',
  'In Review':'bg-yellow-100 text-yellow-700',
  Scheduled: 'bg-blue-100 text-blue-700'
}  

  return (
    <div style={style} ref={setNodeRef} className={`flex items-center gap-4 rounded-xl border p-4 bg-white shadow-sm transition hover:shadow-md ${selected?
      'border-indigo-400 ring-2 ring-indigo-200'
      :
       'border-gray-200'
    } ${isDragging}?'opacity-50':''`} onClick={()=>onSelect(item)}>
      <button {...attributes} {...listeners} onClick={e=>e.stopPropagation()}  className="text-gray-400 cursor-grab active:cursor-grabbing">
        <GripVertical size={22}/>
      </button>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-800">
          {item.title}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {item.description}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <span>By {item.author}</span>
          <span>{item.date}</span>
          <span className="flex items-center gap-1">
            <Eye size={14}/>
            {item.views}
          </span>
        </div>
        
      </div>
      <span className={`rounded-full px-3 py-1 text-sm font-medium whitespace-nowrap ${statusTheme[item.status]}`}>
          {item.status}
        </span>
    </div>
  )
}

export default ContentCard