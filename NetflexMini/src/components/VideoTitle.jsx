import React from 'react'

export const VideoTitle = ({title}) => {
  return (
    <div className='pt-36 px-12'>
        <h1 className='text-6xl font-bold'>{title}</h1>
        <div>
            <button className='bg-gray-500 text-white p-4 px-12 text-xl bg-opacity-50 rounded-lg'>
              ▶️Play
              </button>
            <button className='max-2 bg-gray-500 text-white p-4 px-12 text-xl bg-opacity-50 rounded-lg'>
              More Info
              </button>
        </div>

    </div>
  )
}
