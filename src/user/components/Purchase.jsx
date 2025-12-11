import React from 'react'

function Purchase() {
  return (
     <div className='p-10 my-20 rounded shadow  '>
        {/* duplicated book with status updation */}
        <div className=" rounded mt-4 p-5 bg-gray-100">

          <div className='md:grid grid-cols-[3fr_1fr]'>
            <div className='px-4'>
              <h1 className="text-3xl">Title</h1>
              <h2 className="text-2xl">Author</h2>
              <h3 className='text-xl text-blue-600'>$price</h3>
              <p className='text-justify text-lg'>Abstract:</p>
              <div className='mt-4'>
                <img width={'160px'} height={'120px'} src="https://static.vecteezy.com/system/resources/previews/023/630/157/non_2x/web-button-icon-purchase-button-png.png" alt="" />
              </div>
             

            </div>

            <div className='px-4 mt-10 md:mt-0'>
              <img src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" className='w-full' alt="book" />
               
             
            </div>

            
          </div>

        </div>
      </div>
  )
}

export default Purchase