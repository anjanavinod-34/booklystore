import React, { useState } from 'react'
import { FaInstagramSquare, FaUser } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { IoMenuSharp } from "react-icons/io5";

function Header() {

  const [toggle, setToggle] = useState(false)
  return (
    <>
      <div className="grid grid-cols-3 p-3">

        {/* logo */}
        <div className="flex items-center">
          <img width={'60px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXDvZebG77drmo7xDjnzR_azB8q79vNTbD5Q&s" alt="" />
          <h1 className='font-bold text-2xl ms-4 md:hidden' >BOOKLYSTORE</h1>
        </div>

        {/* title */}

        <div className='md:flex justify-center items-center text-blue-900 hidden'>
          <h1 className=' font-bold text-4xl ms-4'>BOOKLY STORE</h1>
        </div>


        {/* login */}
        <div className="md:flex justify-end items-center hidden">
          <FaInstagramSquare className='me-1' />
          <RiTwitterXLine className='me-1' />
          <FaFacebook className='me-1' />
          <Link to={'/login'} className='btn flex px-2 py-2 ms-2 border border-black items-center hover:bg-black hover:text-white'><FaUser className='me-1' />LOGIN</Link>
        </div>


      </div>




      <nav className='w-full p-3 bg-black text-white md:flex justify-center items-center text-lg'>

        {/* menu icon and login */}


        <div className=" flex justify-between items-center text-2xl p-2 md:hidden">

          <button  onClick={()=>{setToggle(!toggle)}}><IoMenuSharp  className='text-3xl' /></button>
          <Link to={'/login'} > <button className='btn flex px-2 py-2 ms-2 border border-white items-center'><FaUser className='me-1' />LOGIN</button>
          </Link>
        </div>

        <ul className={toggle?"flex flex-col":"md:flex items-center justify-center hidden "}>
          <li className='md:mx-4 mt-2 md:mt-0'><Link to={'/home'}>HOME</Link></li>
          <li className='md:mx-4 mt-2 md:mt-0'><Link to={'/books'}>BOOKS</Link></li>
          <li className='md:mx-4 mt-2 md:mt-0'><Link to={'/contact'}>CONTACT</Link></li>


        </ul>
      </nav>



    </>
  )
}

export default Header