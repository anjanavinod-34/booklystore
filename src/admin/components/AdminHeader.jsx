import React from 'react'
import { FaPowerOff } from 'react-icons/fa'

function AdminHeader() {
  return (
    <>
      <div className='p-3 flex justify-between items-center md:px-20'>
        {/* logo */}
        <div className='flex items-center gap-2  text-blue-800'>

          <img width={'60px'} height={'50px'} src="https://cdn-icons-png.flaticon.com/512/29/29302.png" alt="logo" />
          <h1 className="hidden md:block text-3xl font-bold">BOOKLYSTORE</h1>

        </div>

        {/* logout */}
        <button className='px-3 py-2 bg-black  text-white  hover:bg-white hover:text-black hover:border flex items-center rounded'> <FaPowerOff className='me-1' />LOGOUT</button>
     


      </div>


      {/* marqueue */}
      <div className="w-full bg-black text-white p-2  text-lg">
        <marquee >Welcome Admin,You are all set to manage and  monitor the system .Let's get started!!</marquee>
      </div>

    </>
  )
}

export default AdminHeader