import React from 'react'

function BookStatus() {
  return (
    <>
      <div className='p-10 my-20 rounded shadow  '>
        {/* duplicated book with status updation */}
        <div className=" rounded mt-4 p-5 bg-gray-100">

          <div className='md:grid grid-cols-[3fr_1fr]'>
            <div className='px-4'>
              <h1 className="text-3xl">Title</h1>
              <h2 className="text-2xl">Author</h2>
              <h3 className='text-xl text-blue-600'>$price</h3>
              <p className='text-justify text-lg'>Abstract:</p>
              <div className="flex  mt-4">
                <img width={'120px'} src="https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="pending" />
                <img width={'100px'} src="https://static.vecteezy.com/system/resources/previews/024/382/871/non_2x/approved-sign-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="pending" />
                <img width={'100px'} src="https://media.istockphoto.com/id/1161087510/photo/solved-solution-solving-problem-word-stamp-illustration.jpg?s=170667a&w=0&k=20&c=qDuaM2gd7qwr2jbYO6116Br8qCT2ggNMj7uBGs_PczY=" alt="pending" />

              </div>

            </div>

            <div className='px-4 mt-10 md:mt-0'>
              <img src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" className='w-full' alt="book" />
               
               <div className='mt-4 flex justify-end'>
              <button className=' bg-red-600 text-white p-2 rounded'>DELETE</button>
            </div>
            </div>

            
          </div>

        </div>
      </div>

    </>
  )
}

export default BookStatus