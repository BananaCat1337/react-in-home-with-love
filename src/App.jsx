import React from 'react'
import AppRoutes from './routes/AppRoutes'


function App() {

  return (
    <>
      <div className='container'>
        <div className='flex w-full h-full'>
          <div className='w-[70%]'>
            <AppRoutes />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
