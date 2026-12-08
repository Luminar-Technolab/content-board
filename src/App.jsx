import './App.css'
import StatusCard from "./components/StatusCard";
import ContentCard from "./components/ContentCard";
import ContentDetails from "./components/ContentDetails";
import ContentFilter from "./components/ContentFilter";
import ErrorState from "./components/ErrorState";
import LoadingState from "./components/LoadingState";
import { Plus } from 'lucide-react';
import { initialContent } from './data/contentData';
import { useMemo, useState } from 'react';
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';


function App() {

  const [content,setContent] = useState(initialContent)

  const [selected,setSelected] = useState(initialContent[0])

  const [search,setSearch] =useState('')
  const [status,setStatus] = useState('All')
  const [category,setCategory] = useState('All')

   const sensors= useSensors(
    useSensor(PointerSensor,{
    activationConstraint:{
      distance:5
    }
  }),
  useSensor(KeyboardSensor,{
    coordinateGetter:sortableKeyboardCoordinates
  })
)

  const filteredContent= useMemo(()=>{
   return  content.filter((item)=>{
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.author.toLowerCase().includes(search.toLowerCase())

    const matchStatus = status==='All'|| item.status===status

    const matchCategory = category==='All' || item.category===category
    
    return (
      matchSearch && matchStatus &&  matchCategory
    )
  })
  },[search,status,category,content]
  )

  const handleDragEnd=(event)=>{
    // console.log(event);
    const {over,active} = event

    if(!over || active.id===over.id){
      return
    }
    setContent(prevContent=>{
      const oldIndex = prevContent.findIndex(item=>item.id===active.id)
      const newIndex = prevContent.findIndex(item=>item.id===over.id)
      return arrayMove(prevContent,oldIndex,newIndex)
    })
  }
  
  return (
    <div className='min-h-screen bg-slate-50'>
      {/* header */}
      <header className='border-b bg-white px-6 py-5'>
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <h1 className='text-2xl font-bold text-indigo-600'>Content Studio</h1>
            <p className='text-sm text-gray-500'>Manage your content library</p>
          </div>
          <button className='flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700'>
            <Plus/>
            New Content
          </button>
        </div>
      </header>
      {/* main */}
      <main className='mx-auto max-w-7xl px-6 py-8'>
        {/* statistics */}
        <div className='mb-7 grid grid-col-2 gap-4 md:grid-cols-4'>
          <StatusCard title={'Total Content'} value={content.length}/>
          <StatusCard title={'Published'} value={content.filter(
            item=>item.status==='Published'
          ).length}/>
          <StatusCard title={'Drafts'} value={content.filter(
            item=>item.status==='Draft'
          ).length}/>
          <StatusCard title={'In Review'} value={content.filter(
            item=>item.status==='In Review'
          ).length}/>
        </div>
        {/* filter */}
        <ContentFilter 
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        category={category}
        setCategory={setCategory} />
        {/* content list & preview */}
        <div className='grid grid-cols-1 items-start gap-6 lg:grid-cols-3'>
          {/* content list */}
          <section className='space-y-4 lg:col-span-2'>
            <div className="flex items-center justify-between">
              <h2 className='font-bold text-gray-800'>Content List ({filteredContent.length})</h2>
              <span className='text-sm text-gray-400'>Drag cards to reorder</span>
            </div>
            {/* duplicated  */}
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} sensors={sensors} >
              <SortableContext items={filteredContent.map(item=>item.id)} strategy={verticalListSortingStrategy}>
                {
                  filteredContent.map(item=>(
                    <ContentCard key={item.id} item={item} selected={selected?.id===item.id} onSelect={setSelected}/>
                  ))
                }
              </SortableContext>
            </DndContext>
            
            {/* loading, error control demo */}
            <div className='flex flex-wrap gap-2 rounded-xl bg-white p-4 shadow-sm'>
              <span className='mr-auto self-center text-xs text-gray-500'>Test Application States : </span>
              <button className='rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700'>Loading</button>
              <button className='rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700'>Error</button>
              <button className='rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700'>Success</button>
            </div>
          </section>
          {/* detail content */}
          <aside className='lg:sticky lg:top-5'>
            <ContentDetails item={selected} onClose={()=>setSelected(null)}/>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default App
