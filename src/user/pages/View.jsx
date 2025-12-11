import React, { useState } from 'react'
import Header from '../components/Header'
import { FaBackward, FaCamera, FaEye, FaForward } from 'react-icons/fa'
import { Link, useSearchParams } from 'react-router-dom'

function View() {

  const[modalStatus,setModalStatus]=useState(false)
  return (
    <>
      <Header />
      <div className='md:m-10 m-5'>

        <div className='border shadow border-gray-200 p-5'>

          <div className="md:grid grid-cols-4 gap-x-10">
            <div className="col-span-1">
              <img className='w-full' src="https://m.media-amazon.com/images/I/71cRwWclCvL._UF1000,1000_QL80_.jpg" alt="book" />
            </div>

            <div className="col-span-3">
              <div className="flex justify-between items-center md:mt-0 mt-10">
                <div className="h1 font-bold text-3xl ">Title</div>
                <button onClick={()=>setModalStatus(!modalStatus)}> <FaEye /></button>
              </div>

              <h4 className=" my-5 text-xl text-blue-600">Author</h4>

              <div className='md:grid grid-cols-3 gap-5 my-10'>


                <p className='font-bold'>Publisher:</p>
                <p className='font-bold'> Language:</p>
                <p className='font-bold'>No of Pages:</p>
                <p className='font-bold'>Category:</p>
                <p className='font-bold'>ISBN:</p>
                <p className='font-bold'>Original Price:</p>
                <p className='font-bold'>Seller:</p>




              </div>

              <div className=' md:my-10 my-4 text-justify'>
                <p className='font-bold text-lg mb-4'>Abstract:</p>
              </div>

              <div className="flex justify-end items-center">
                <Link to={'/books'} className='btn bg-blue-900 text-white p-2 flex justify-center items-center rounded'><FaBackward className='me-2' />Back</Link>
                <button className='btn bg-green-900 text-white p-2 flex justify-center items-center rounded ms-2'>Buy $ 17.90</button>

              </div>



            </div>

          </div>


        </div>


        {/* modal */}
       {
        modalStatus &&  
        <div className="relative z-10 overflow-y-auto" onClick={()=>setModalStatus(!modalStatus)} >
          <div className='bg-gray-500/75 fixed inset-0 '>

            <div className='flex justify-center items-center min-h-screen scroll-auto'>

              <div className="bg-white rounded-2xl md:w-250 w-100 ">

                {/* modal title */}

                <div className='bg-black text-white p-3 flex justify-between items-center '>
                  <h3>Books Images</h3>
                </div>
                {/* modal body */}

                <div className='relative p-5'>
                  <p className='text-blue-600 flex items-center'><FaCamera className='me-2' />Camera click of the book in the hand of seller</p>


                  {/* books rows and columns */}

                  <div className="md:flex flex-wrap my-4">
                    <img className=' md:w-75 w-50 md:me-2 mb-3 md:mt-0' src="https://m.media-amazon.com/images/I/71cRwWclCvL._UF1000,1000_QL80_.jpg" alt="book" />
                    <img className=' md:w-75 w-50 md:me-2 mb-3 md:mt-0' src="https://m.media-amazon.com/images/I/71cRwWclCvL._UF1000,1000_QL80_.jpg" alt="book" />

                    <img className=' md:w-75 w-50 md:me-2 mb-3 md:mt-0' src="https://m.media-amazon.com/images/I/71cRwWclCvL._UF1000,1000_QL80_.jpg" alt="book" />


                  </div>



                </div>
              </div>
            </div>

          </div>
        </div>
       }
      </div>

    </>
  )
}

export default View