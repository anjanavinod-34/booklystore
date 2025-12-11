import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'


function AdminCollection() {

  const [tab, setTab] = useState(1)
  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5'>

        <div className='col-span-1'>
          <AdminSidebar />
        </div>


        <div className="col-span-4">

          <h1 className='font-bold text-3xl text-center my-5'> All Collections</h1>
          <div className='flex justify-center items-center text-xl '>
            <p onClick={() => setTab(1)} className={tab == 1 ? 'border-l border-t border-r p-2 border-gray-500  text-blue-500 font-bold' : 'border-b p-2 border-gray-500  font-bold'}>BOOKS</p>
            <p onClick={() => setTab(2)} className={tab == 2 ? 'border-l border-t border-r p-2 border-gray-500  text-blue-500 font-bold' : 'border-b p-2 border-gray-500 font-bold '}>USERS</p>
          </div>

          <div className='md:px-20 p-5'>
            {
              tab == 1 &&
              <div className=' md:grid grid-cols-4 w-full my-5'>
                {/* duplicated book card */}

                <div className='shadow rounded p-3 m-4  md:my-0'>
                  <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

                  <div className=' flex flex-col justify-center items-center mt-4'>
                    <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                    <p>Title</p>
                    <p>$ 12</p>
                    <button className='bg-green-600 text-white p-2 w-full mt-'>APPROVE</button>
                  </div>
                </div>
                <div className='shadow rounded p-3 m-4  md:my-0'>
                  <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

                  <div className=' flex flex-col justify-center items-center mt-4'>
                    <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                    <p>Title</p>
                    <p>$ 12</p>
                    <button className='bg-green-600 text-white p-2 w-full mt-'>APPROVE</button>
                  </div>
                </div>
                <div className='shadow rounded p-3 m-4  md:my-0'>
                  <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

                  <div className=' flex flex-col justify-center items-center mt-4'>
                    <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                    <p>Title</p>
                    <p>$ 12</p>
                    <button className='bg-green-600 text-white p-2 w-full mt-'>APPROVE</button>
                  </div>
                </div>
                <div className='shadow rounded p-3 m-4  md:my-0'>
                  <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

                  <div className=' flex flex-col justify-center items-center mt-4'>
                    <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                    <p>Title</p>
                    <p>$ 12</p>
                    <button className='bg-green-600 text-white p-2 w-full mt-'>APPROVE</button>
                  </div>
                </div>

              </div>
            }
            {
              tab == 2 &&
              <div className='md:grid grid-cols-3 w-full my-5  gap-5'>
                {/* duplicated user card */}

                <div className='bg-gray-100 p-2 m-2 rounded'>
                  <h1 className='text-xl text-red-600  font-bold'>ID:2345-6b76-234-34</h1>


                  <div className='flex items-center mt-3'>
                    <img style={{ width: '80px', height: "80px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />

                    <div className='flex flex-col  ml-3 w-full'>
                      <h1 className='text-2xl font-bold text-blue-600'>Username</h1>
                      <h2 className='font-bold text-lg'>Email</h2>

                    </div>
                  </div>
                </div>
                <div className='bg-gray-100 p-2 m-2 rounded'>
                  <h1 className='text-xl text-red-600  font-bold'>ID:2345-6b76-234-34</h1>


                  <div className='flex items-center mt-3'>
                    <img style={{ width: '80px', height: "80px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />

                    <div className='flex flex-col  ml-3 w-full'>
                      <h1 className='text-2xl font-bold text-blue-600'>Username</h1>
                      <h2 className='font-bold text-lg'>Email</h2>

                    </div>
                  </div>
                </div>

                <div className='bg-gray-100 p-2 m-2 rounded'>
                  <h1 className='text-xl text-red-600  font-bold'>ID:2345-6b76-234-34</h1>


                  <div className='flex items-center mt-3'>
                    <img style={{ width: '80px', height: "80px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />

                    <div className='flex flex-col  ml-3 w-full'>
                      <h1 className='text-2xl font-bold text-blue-600'>Username</h1>
                      <h2 className='font-bold text-lg'>Email</h2>

                    </div>
                  </div>
                </div>

                <div className='bg-gray-100 p-2 m-2 rounded'>
                  <h1 className='text-xl text-red-600  font-bold'>ID:2345-6b76-234-34</h1>


                  <div className='flex items-center mt-3'>
                    <img style={{ width: '80px', height: "80px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />

                    <div className='flex flex-col  ml-3 w-full'>
                      <h1 className='text-2xl font-bold text-blue-600'>Username</h1>
                      <h2 className='font-bold text-lg'>Email</h2>

                    </div>
                  </div>
                </div>

                <div className='bg-gray-100 p-2 m-2 rounded'>
                  <h1 className='text-xl text-red-600  font-bold'>ID:2345-6b76-234-34</h1>


                  <div className='flex items-center mt-3'>
                    <img style={{ width: '80px', height: "80px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />

                    <div className='flex flex-col  ml-3 w-full'>
                      <h1 className='text-2xl font-bold text-blue-600'>Username</h1>
                      <h2 className='font-bold text-lg'>Email</h2>

                    </div>
                  </div>
                </div>

                <div className='bg-gray-100 p-2 m-2 rounded'>
                  <h1 className='text-xl text-red-600  font-bold'>ID:2345-6b76-234-34</h1>


                  <div className='flex items-center mt-3'>
                    <img style={{ width: '80px', height: "80px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />

                    <div className='flex flex-col  ml-3 w-full'>
                      <h1 className='text-2xl font-bold text-blue-600'>Username</h1>
                      <h2 className='font-bold text-lg'>Email</h2>

                    </div>
                  </div>
                </div>

                <div className='bg-gray-100 p-2 m-2 rounded'>
                  <h1 className='text-xl text-red-600  font-bold'>ID:2345-6b76-234-34</h1>


                  <div className='flex items-center mt-3'>
                    <img style={{ width: '80px', height: "80px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />

                    <div className='flex flex-col  ml-3 w-full'>
                      <h1 className='text-2xl font-bold text-blue-600'>Username</h1>
                      <h2 className='font-bold text-lg'>Email</h2>

                    </div>
                  </div>
                </div>













              </div>
            }
          </div>



        </div>
      </div>
    </>
  )
}

export default AdminCollection