import './App.css'
import StatusCard from "./components/StatusCard";
import ContentCard from "./components/ContentCard";
import ContentDetails from "./components/ContentDetails";
import ContentFilter from "./components/ContentFilter";
import ErrorState from "./components/ErrorState";
import LoadingState from "./components/LoadingState";
import { Plus } from 'lucide-react';


function App() {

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
          <StatusCard/>
          <StatusCard/>
          <StatusCard/>
          <StatusCard/>
        </div>
        {/* filter */}
        <ContentFilter/>
        {/* content list & preview */}
        <div className='grid grid-cols-1 items-start gap-6 lg:grid-cols-3'>
          {/* content list */}
          <section className='space-y-4 lg:col-span-2'>
            <div className="flex items-center justify-between">
              <h2 className='font-bold text-gray-800'>Content List (5)</h2>
              <span className='text-sm text-gray-400'>Drag cards to reorder</span>
            </div>
            <ContentCard/>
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
            <ContentDetails/>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default App
