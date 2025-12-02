import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <>
      <div style={{ minHeight: '300px' }} className='bg-gray-800'>

        <div className="md:grid grid-cols-3 text-white p-10 gap-10 ">

          <div className="p-3">
            <h1 className="font-bold text-xl ">ABOUT US</h1>
            <p className='text-justify'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Porro fuga doloremque voluptatibus nihil laborum nemo ea id neque placeat ipsam sint, ipsa accusamus, voluptatum, dolores illum? Amet, ut? A, blanditiis.
              Quod soluta at possimus blanditiis iusto fuga tenetur harum? Incidunt hic nesciunt amet, distinctio laudantium mollitia earum, quaerat veniam sapiente dolor blanditiis illo. Expedita nihil cum architecto id maiores suscipit.</p>
          </div>

          <div className="p-3">
            <h1 className='font-bold text-xl'>NEWS LETTER</h1>
            <h2 className='mt-3 text-lg'>Stay Updated with our latest trends</h2>
            <div className="flex items-center">
              <input
                type="text"
                className="w-72 text-black bg-white placeholder-gray-900 h-10 mt-4 p-2"
                placeholder="Email ID"
              />

              <button className="bg-yellow-400 h-10 w-10 flex items-center justify-center mt-4">
                <FaArrowRight />
              </button>
            </div>

          </div>

          <div className="p-3">
            <h1 className='font-bold text-xl'>FOLLOW US</h1>
            <h2 className='mt-3 text-lg'> Let us be social</h2>
            <div className="flex gap-2 mt-4">
              <FaInstagramSquare />
              <RiTwitterXLine />
              <FaFacebook />
              <FaLinkedin />
            </div>



          </div>

        </div>

      </div>
    </>
  )
}

export default Footer