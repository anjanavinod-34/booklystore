import React, { useState } from 'react'
import { FaPeace, FaPen } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'

function Edit() {
  const[offcanvasStatus,setOffcanvasStatus]=useState(false)
  return (
    <div>
      <button onClick={()=>setOffcanvasStatus(true)} className='rounded text-blue-600 border border-blue-600 flex items-center p-3 hover:bg-blue-600 hover:text-white'><FaPen className='me-2' />Edit</button>

   {
    offcanvasStatus &&  
      <div>

        {/* offcanvas */}
        <div className="fixed inset-0 bg-gray-500/75 w-full h-full">

          <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>

            {/* offcanvas head */}
            <div className="bg-black flex justify-between text-2xl text-white py-4">
              <h1>Update User Profile</h1>
              <FaXmark onClick={()=>setOffcanvasStatus(false)}  className='me-3' />
            </div>

            {/* offcanvas body */}

            {/* profile pic with edit img icon */}

            <div className=" flex justify-center items-center flex-col my-5">
              <label htmlFor='uploadProfile'> <input type="file" id='uploadProfile' hidden />
                <img className='z-52' height={'150px'} width={'150px'} style={{ borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />
                <button className="button bg-yellow-300 z-53  text-white py-2 px-3 rounded" style={{ marginTop: '-20px', marginLeft: "75px" }}><FaPen /></button>

              </label>


              {/* inputs username,new password,confirm password,bio */}
              <div className="mt-10 mb-3 w-full px-5">
                <input type="text" className="w-full bg-white border border-gray-300 p-2 rounded" placeholder='Username' />

              </div>
              <div className=" mb-3 w-full px-5">
                <input type="password" className="w-full bg-white border border-gray-300 p-2 rounded" placeholder='New Password' />

              </div>
              <div className="mb-3 w-full px-5">
                <input type="password" className="w-full bg-white border border-gray-300 p-2 rounded" placeholder='Confirm Password' />

              </div>

              <div className=" mb-3 w-full px-5">
                <textarea type="text" className="w-full bg-white border border-gray-300 p-2 rounded" placeholder='Bio' />

              </div>


              {/* buttons for reset and update */}

              <div className="flex justify-end w-full px-5">
                <button className='bg-yellow-500 text-white font-semibold px-3 py-2 rounded'>RESET</button>
                <button className='bg-green-500 text-white font-semibold px-3 py-2 rounded ms-3'>UPDATE</button>
              </div>







            </div>


          </div>
        </div>

      </div>
   }
    </div>
  )
}

export default Edit