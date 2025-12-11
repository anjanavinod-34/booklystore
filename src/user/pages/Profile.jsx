import React, { useState } from 'react'
import Header from '../components/Header'
import { FaCircleCheck, FaPen } from 'react-icons/fa6'
import Edit from '../components/Edit'
import SellBook from '../components/SellBook'
import BookStatus from '../components/BookStatus'
import Purchase from '../components/Purchase'

function Profile() {


  const [tabNo, setTabNo] = useState(1)

  return (
    <>
      <Header />
      {/* black bg */}
      <div style={{ height: "200px" }} className='bg-black w-full'></div>

      {/* profile  img circular div */}
      <div style={{ width: '230px', height: "230px", borderRadius: '50%', marginTop: '-120px', marginLeft: '70px' }} className='bg-white p-3 '>


        <img style={{ width: '200px', height: "200px", borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user" />
      </div>

      {/* username and edit button */}

      <div className=' px-20 md:flex items-center justify-between m-3'>
        <h1 className="font-bold md:text-4xl text-3xl flex">Username<FaCircleCheck className='ms-3 text-blue-600  text-xl' /></h1>
        <Edit/>
      </div>


      <p className="text-justify md:px-20 px-5 my-5">

        This is your personal reading space where you can update your account details, manage your profile information, fine-tune your preferences, and personalize your overall bookstore experience all brought together in one clean, organized page designed just for you. It helps you keep your reading identity consistent across the site while giving you full control over how you present yourself. A simple, calm corner of the bookstore where your story begins.
      </p>

      <div className='md:px-40'>
        {/* tabs */}

        <div className="flex justify-center items-center font-medium text-lg  my-8">
          <p onClick={() => setTabNo(1)} className={tabNo == 1 ? ' border-l border-t border-r border-gray-200 text-blue-600 p-4 cursor-pointer' : ' border-b  border-gray-200 p-4 cursor-pointer'}>SELL BOOKS</p>

          <p onClick={() => setTabNo(2)} className={tabNo == 2 ? ' border-l border-t border-r border-gray-200 text-blue-600 p-4 cursor-pointer' : ' border-b  border-gray-200 p-4 cursor-pointer'}>BOOK STATUS</p>
          
          <p onClick={() => setTabNo(3)} className={tabNo == 3 ? ' border-l border-t border-r border-gray-200 text-blue-600 p-4 cursor-pointer' : ' border-b  border-gray-200 p-4 cursor-pointer'}>PURCHASE HISTORY</p>
        </div>
     

      {/* contents */}

      {
        tabNo == 1 &&
        <div> <SellBook/></div>
      }
      {
        tabNo == 2 &&
        <div><BookStatus/></div>
      }
      {
        tabNo == 3 &&
        <div><Purchase/></div>

      }
       </div>

    </>
  )
}

export default Profile