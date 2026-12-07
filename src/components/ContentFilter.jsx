import { Search } from 'lucide-react'
import React from 'react'

function ContentFilter({search,setSearch,status,setStatus,category,setCategory}) {
  return (
    <div className='flex flex-wrap gap-3 mb-5'>
      {/* search box*/}
      <div className="relative flex-1">
        <Search size={18} className='absolute left-3 top-3 text-gray-400'/>
        <input value={search} onChange={e=>setSearch(e.target.value)} className='w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-indigo-400' type="text" placeholder='Search Content...' />
      </div>
      {/* status filter */}
      <select value={status} onChange={e=>setStatus(e.target.value)} className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none" >
        <option value="All">All Status</option>
        <option value="Published">Published</option>
        <option value="Draft">Draft</option>
        <option value="In Review">In Review</option>
        <option value="Scheduled">Scheduled</option>
      </select>
      {/* category filter */}
      <select value={category} onChange={e=>setCategory(e.target.value)} className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm outline-none" >
        <option value="All">All Categories</option>
        <option value="Technology">Technology</option>
        <option value="Programming">Programming</option>
        <option value="Design">Design</option>
      </select>
    </div>
  )
}

export default ContentFilter