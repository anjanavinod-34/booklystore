import React from 'react'
import Header from '../components/Header'
import { FaLocationArrow, FaMailBulk, FaMailchimp, FaPhoneAlt } from 'react-icons/fa'
import { FaLocationPin } from 'react-icons/fa6'


function Contact() {
  return (
    <>
      <Header />
      <div className='md:px-40 px-10'>

        <h1 className='my-10 font-bold text-4xl text-center'>Contact</h1>

        <p className='text-justify'>If you have any questions about books, orders, or membership plans, our support team is always ready to assist you. Whether you need help with tracking an order, choosing the right book, or resolving an account issue, we’re here to make your BooklyStore experience smooth and enjoyable. We aim to provide quick, clear, and friendly support whenever you need us. Every query matters to us, and we make sure you receive the guidance you’re looking for. From product details to delivery updates, our team is here to keep everything simple and stress-free. If you’re facing any issues on the website, just reach out and we’ll resolve them as soon as possible. We believe that great service is a part of a great reading experience. No matter how small your doubt is, feel free to contact us—we’re always happy to help at BooklyStore.</p>


        <div className="md:grid grid-cols-3  my-15  items-center">

          {/* location */}

          <div className='flex  items-center mb-3 md:mb-0 '>

            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }} className='bg-gray-200 flex items-center justify-center me-2'><FaLocationPin className='text-blue-800  ' /></div>

            <p className='text-lg ms-5'>123 Main Street,APT 123,Any Town CA 91234</p>
          </div>



          {/* call */}
          <div className='flex  items-center mb-3 md:mb-0'>

            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }} className='bg-gray-200 flex items-center justify-center me-2'><FaPhoneAlt className='text-green-800' /></div>

            <p className='text-lg ms-5'>98763536223</p>
          </div>

          {/* email */}
          <div className='flex  items-center  mb-3 md:mb-0'>

            <div style={{ width: '50px', height: '50px', borderRadius: '50%' }} className='bg-gray-200 flex items-center justify-center me-2'><FaMailBulk className='text-red-800  ' /></div>

            <p className='text-lg ms-5'>Bookstore@book.com</p>
          </div>



        </div>




        <div className='md:grid grid-cols-2 md:px-40 my-5 p-5 gap-x-20'>


          <div className='text-center p-5 rounded bg-gray-200'>

            <h1 className='text-3xl font-semibold'>Send me message</h1>

            <div className="mb-3 mt-4">
              <input type="text" className='w-full p-2 bg-white placeholder-gray-400 rounded' placeholder='Name' />
            </div>
            <div className="mb-3">
              <input type="text" className='w-full p-2 bg-white placeholder-gray-400 rounded' placeholder='Email' />
            </div>
            <div className="mb-3 ">
              <textarea rows={5} type="text" className='w-full p-2 bg-white placeholder-gray-400 rounded' placeholder='Message' />
            </div>

            <div className="mt-3">
              <button className='w-full bg-black px-3 py-2 text-white'>SUBMIT</button>
            </div>





          </div>

          <div className='mt-7 md:mt-0 h-full'>
           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125881.39707847715!2d76.38859249726559!3d9.613027800000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b062b0048798a97%3A0xacc9f8e3752e5614!2sBookstorebooks.com!5e0!3m2!1sen!2sin!4v1765213241933!5m2!1sen!2sin"  width="100%" height="450" style={{border:0}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>





        </div>







      </div>




    </>
  )
}

export default Contact