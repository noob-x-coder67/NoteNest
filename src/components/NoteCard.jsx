import React from 'react'
import CategoryBadge from './CategoryBadge'

const NoteCard = (props) => {
  return (
    <div className='bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100'>
      <div className='flex justify-between items-center mb-3'>
        <CategoryBadge category={props.category} />
        <span className='text-xs text-gray-400'>{props.date}</span>
      </div>
      <h3 className='text-gray-800 font-semibold text-base mb-1'>{props.title}</h3>
      <p className='text-gray-500 text-sm mb-4'>{props.content}</p>
      <button onClick={() => {
        props.onDelete(props.id)
      }}
      className='text-xs font-bold text-white transition-colors bg-red-500 hover:bg-red-600 px-3 py-2 rounded '>Delete Note</button>
    </div>
  )
}

export default NoteCard