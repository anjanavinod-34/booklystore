import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { FaXmark } from 'react-icons/fa6'
import { FaPen } from 'react-icons/fa'

function AdminProfile() {

  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5">
        <div className="col-span-1">
          <AdminSidebar />
        </div>
        <div className="col-span-4 p-5">
          <h1 className="text-center font-bold mb-10 text-4xl">Settings</h1>
          <div className="md:grid grid-cols-2 my-3 items-center">
            <div className='text-justify'>
              <p>
                Welcome  Admin — the quiet powerhouse behind your Book Management System. Here, the admin can shape the entire library’s behavior with the finesse of someone tuning a vintage bookshelf clock.

              </p>
              <p className='text-lg my-5 font-bold'> 🔧 What You Can Do</p>

              <ul className=''>
                <li>
                  <span className='font-bold'>Manage Books</span> – Add, edit, or remove books as smoothly as sliding titles on a digital shelf.</li>
                <li><span className='font-bold'> Configure Categories</span> – Create and organize genres so readers wander through a clean, well-curated maze.</li>
                <li><spanc className='font-bold'>User Roles & Permissions </spanc>– Decide who gets the master key and who gets a guest pass.</li>
                <li><span className='font-bold'>System Preferences </span>– Toggle themes, layout styles, and workflow preferences to keep the app feeling fresh.</li>
                <li><span className='font-bold'>Data Backup & Sync</span> – Keep your library’s heartbeat safe and synchronized.</li>
              </ul>




              <p className='text-lg my-5 font-bold'>
                🧭 Why It Matters

              </p>
              <p>
                This panel is the librarian’s secret spellbook — the place that lets you fine-tune the ecosystem, keep records tidy, and ensure your library runs with zero clutter turbulence.

              </p>
            </div>

            <div className='px-10'>

              <div className='bg-blue-100 p-10 w-full h-full md:mt-0 mt-9 rounded'>



                {/* offcanvas body */}

                {/* profile pic with edit img icon */}

                <div className=" flex justify-center items-center flex-col m-5">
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

                  


                  {/* buttons for reset and update */}

                  <div className="flex justify-end w-full px-5">
                    <button className='bg-yellow-500 text-white font-semibold px-3 py-2 rounded'>RESET</button>
                    <button className='bg-green-500 text-white font-semibold px-3 py-2 rounded ms-3'>UPDATE</button>
                  </div>







                </div>


              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default AdminProfile