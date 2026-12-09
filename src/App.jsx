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
  const [showModal,setShowModal] = useState(false)
  const [newContent,setNewContent] = useState({
    id:'',title:'',description:'',author:'',category:'',status:'',date:'',views:0
  })
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState(false)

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

  const handleContentCreation = (e)=>{
    e.preventDefault()
    const newEntry = {
      id:crypto.randomUUID(),title:newContent.title,description:newContent.description,author:'You',category:'Technology',status:'Draft',date:new Date().toISOString().slice(0,10),views:0
    }
    setContent(prevContent=>[newEntry ,...prevContent])
    setSelected(newEntry)
    setNewContent({
    id:'',title:'',description:'',author:'',category:'',status:'',date:'',views:0
  })
  setSearch('')
  setStatus('All')
  setCategory('All')
  setShowModal(false)
  }

  const simulateLoading = ()=>{
    setLoading(true)
    setError(false)

    setTimeout(() => {
      setLoading(false)
    }, 1500);
  }
  
  const simulateError=()=>{
    setLoading(false)
    setError(true)
  }

  return (
    <>
      <div className='min-h-screen bg-slate-50'>
        {/* header */}
        <header className='border-b bg-white px-6 py-5'>
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div>
              <h1 className='text-2xl font-bold text-indigo-600'>Content Studio</h1>
              <p className='text-sm text-gray-500'>Manage your content library</p>
            </div>
            <button onClick={()=>setShowModal(true)} className='flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700'>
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
              {/* loading state */}
              {
                loading?
                <LoadingState/>
                :error?
                <ErrorState onRetry={simulateLoading}/>
                :
                filteredContent.length===0?
                (
                  <div className='rounded-xl border bg-white p-10 text-center'>
                    <p className='font-semibold text-gray-700'>No Content Found</p>
                    <p className='mt-2 text-sm text-gray-400'>Try changing your search or filter.</p>
                    <button onClick={()=>{
                      setSearch('')
                      setStatus('All')
                      setCategory('All')
                    }} className='mt-3 text-sm font-semibold text-indigo-600'>
                      Clear filters
                    </button>
                  </div>
                ) :
                <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} sensors={sensors} >
                <SortableContext items={filteredContent.map(item=>item.id)} strategy={verticalListSortingStrategy}>
                  {
                    filteredContent.map(item=>(
                      <ContentCard key={item.id} item={item} selected={selected?.id===item.id} onSelect={setSelected}/>
                    ))
                  }
                </SortableContext>
              </DndContext>
              }
              {/* duplicated  */}
              
              
              {/* loading, error control demo */}
              <div className='flex flex-wrap gap-2 rounded-xl bg-white p-4 shadow-sm'>
                <span className='mr-auto self-center text-xs text-gray-500'>Test Application States : </span>
                <button onClick={simulateLoading} className='rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700'>Loading</button>
                <button onClick={simulateError} className='rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700'>Error</button>
                <button onClick={()=>{
                  setLoading(false)
                  setError(false)
                }} className='rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700'>Success</button>
              </div>
            </section>
            {/* detail content */}
            <aside className='lg:sticky lg:top-5'>
              <ContentDetails item={selected} onClose={()=>setSelected(null)}/>
            </aside>
          </div>
        </main>
      </div>
      {
        showModal &&
        <div className='flex justify-center items-center bg-black/40 p-4 fixed inset-0 z-50'>
          <form onSubmit={handleContentCreation} className="w-full max-w-md rounded-2xl bg-white shadow-2xl p-6">
            <h2 className='mb-5 text-xl font-bold'>Create New Content</h2>
            <label className='text-sm font-medium' >Title</label>
            <input value={newContent.title} onChange={e=>setNewContent({...newContent,title:e.target.value})} type="text" placeholder='Enter content Title' required className='mt-2 w-full rounded-lg border p-3 text-sm outline-none focus:border-indigo-500' />
            <label className='mt-4 text-sm font-medium'>Description</label>
            <textarea value={newContent.description} onChange={e=>setNewContent({...newContent,description:e.target.value})}  type="text" placeholder='Enter description' rows={4} className='mt-2 w-full rounded-lg border p-3 text-sm outline-none focus:border-indigo-500' />
            <div className='mt-5 flex justify-end gap-3'>
              <button type='button' onClick={()=>setShowModal(false)} className='rounded-lg border px-4 py-2 text-sm'>Cancel</button>
              <button type='submit' className='rounded-lg border px-4 py-2 text-sm bg-indigo-500 text-white hover:bg-indigo-700'>Create</button>
            </div>
          </form>
        </div>
      }
    </>
  )
}

export default App
