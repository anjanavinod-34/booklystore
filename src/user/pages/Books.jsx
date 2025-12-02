import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Footer from '../../components/Footer'

function Books() {

  const [toggle, setToggle] = useState(false)

  return (
    <>
      <div className="flex flex-col justify-center items-center my-5">
        <h1 className='text-3xl font-bold my-3'>All Books</h1>
        <div className="flex my-5 gap-5">
          <input type="text" className='w-100 text-black  placeholder-gray-600 border border-gray-300 p-2' placeholder='Search by Book Title' />
          <button className='p-2 bg-blue-800'>Search</button>
        </div>



      </div>

      {/* book card & filters */}
      <div className="md:grid grid-cols-4 p-5 md:px-20 mb-10">


        {/* filter */}

        <div className="col-span-1">

          <div className='flex justify-between'>
            <h1 className="font-bold text-2xl">Filter</h1>
            <button onClick={() => setToggle(!toggle)} className=' font-bold text-2xl md:hidden'><FaBars /></button>

          </div>

          {/* list of filters */}

          <div className={toggle ? "block" : "md:block hidden"}>

            {/* duplicated filter items */}
            <div className='mt-3'>
              <input type="radio" name="filter" id="key1" />
              <label className='ms-3' htmlFor='key1'>Category-name</label>
            </div>

            <div className='mt-3'>
              <input type="radio" name="filter" id="key1" />
              <label className='ms-3' htmlFor='key1'>No Filter</label>
            </div>


          </div>



        </div>
        {/* book card */}

        <div className="col-span-3">
          <div className="md:grid grid-cols-4 mt-5 md:mt-0">

            {/* duplicated book card */}

            <div className='shadow rounded p-3 m-4  md:my-0'>
              <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

              <div className=' flex flex-col justify-center items-center mt-4'>
                <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                <p>Title</p>
                <Link to={'books/id/view'} className='bg-blue-700 p-2 text-white  mt-3'>View Book</Link>
              </div>
            </div>
              {/* duplicated book card */}

            <div className='shadow rounded p-3 m-4  md:my-0'>
              <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

              <div className=' flex flex-col justify-center items-center mt-4'>
                <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                <p>Title</p>
                <Link to={'books/id/view'} className='bg-blue-700 p-2 text-white  mt-3'>View Book</Link>
              </div>
            </div>
              {/* duplicated book card */}

            <div className='shadow rounded p-3 m-4  md:my-0'>
              <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

              <div className=' flex flex-col justify-center items-center mt-4'>
                <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                <p>Title</p>
                <Link to={'books/id/view'} className='bg-blue-700 p-2 text-white  mt-3'>View Book</Link>
              </div>
            </div>
              {/* duplicated book card */}

            <div className='shadow rounded p-3 m-4  md:my-0'>
              <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

              <div className=' flex flex-col justify-center items-center mt-4'>
                <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
                <p>Title</p>
                <Link to={'books/id/view'} className='bg-blue-700 p-2 text-white  mt-3'>View Book</Link>
              </div>
            </div>
          </div>

        </div>

      </div>
  
    </>
  )
}

export default Books