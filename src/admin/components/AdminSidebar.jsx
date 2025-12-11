import React from 'react'
import { FaChartSimple, FaDatabase, FaGear } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

function AdminSidebar() {
  return (
    
      <div className=' bg-blue-200  md:min-h-screen h-fit md:flex flex-col justify-center items-center py-10 '>
        {/* image */}
        <div className='flex justify-center'>
          <img width={'200px'} height={'200px'} style={{ borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="profile" />
        </div>



        {/* name */}
        <h1 className="text-2xl font-bold my-5 text-center">Name</h1>


        {/* navlinks */}

        <div className='mt-8 flex flex-col justify-center items-center mb-10'>

         <div className='mt-3'> 
          <Link to={'/admin/dashboard'} className='flex items-center'><FaChartSimple className='me-2'/>Dashboard</Link>
          </div>
     
       <div className='mt-3'> 
          <Link to={'/admin/collections'} className='flex items-center'><FaDatabase className='me-2'/>Collections</Link>
          </div>
            <div className='mt-3'> 
          <Link to={'/admin/profile'} className='flex items-center'><FaGear className='me-2'/>Settings</Link>
          </div>

        
        </div>

      </div>

    
  )
}

export default AdminSidebar