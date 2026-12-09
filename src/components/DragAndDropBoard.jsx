import React from 'react'
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import ContentCard from './ContentCard';

function DragAndDropBoard({filteredContent,setContent,selected,setSelected}) {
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
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd} sensors={sensors} >
                <SortableContext items={filteredContent?.map(item=>item.id)} strategy={verticalListSortingStrategy}>
                  {
                    filteredContent?.map(item=>(
                      <ContentCard key={item.id} item={item} selected={selected?.id===item.id} onSelect={setSelected}/>
                    ))
                  }
                </SortableContext>
              </DndContext>
  )
}

export default DragAndDropBoard