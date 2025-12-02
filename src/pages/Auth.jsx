import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';
function Auth({ registerURL }) {

  const [viewPassword, setViewPassword] = useState(false)

  return (
    <div className='w-full min-h-screen flex justify-center items-center bg-[url(/loginbg.jpg)] bg-cover bg-center text-black'>

      <div className='p-10'>
        <h1 className='text-center font-bold text-4xl'>BOOKSTORE</h1>
        <div className="bg-black text-white p-5 flex flex-col justify-center items-center my-5 rounded-2xl" style={{ width: '400px' }}>

          {/* user logo */}
          <div className="border border-white mb-5 flex  justify-center items-center" style={{ borderRadius: '50%', width: '100px', height: '100px' }} >
            <FaUser className='text-5xl' />
          </div>

          {/* choose in between either it is a login page or else it is a  reg page (form title)*/}
          <h1 className='text-3xl'>{registerURL ? "Register" : "Login"}</h1>

          {/* form */}


          <form className='w-full my-5'>
            {/* username-register */}
            {
              registerURL &&
              <input type="text" className=' w-full bg-white p-2 text-black placeholder-gray-600 rounded my-5' placeholder='Username' />

            }

            {/* email */}

            <input type="text" className=' w-full bg-white p-2 text-black placeholder-gray-600 rounded mb-5' placeholder='Email' />


            {/* password */}


            <div className='flex items-center '>
              <input type={viewPassword ? "text" : "password"} className='w-full bg-white p-2 text-black placeholder-gray-600 rounded mb-5' placeholder='Password' />
              {
                viewPassword ?
                  <FaEyeSlash onClick={() => { setViewPassword(!viewPassword) }} className='text-gray-400' style={{ marginLeft: '-30px', marginTop: "-20px" }} />
                  :
                  <FaEye onClick={() => { setViewPassword(!viewPassword) }} className='text-gray-400' style={{ marginLeft: '-30px', marginTop: "-20px" }} />
              }


            </div>

            {/* forgot password */}

            {
              !registerURL &&
              <div className='mt-3 flex justify-between'>
                <small className='font-semibold text-yellow-400'>*Never share your password with others</small>
                <button className='text-xs underline'> Forgot Password</button>
              </div>

            }

            {/* btn register/login */}
            <div className='text-center'>

              {
                registerURL ?
                  <button className='bg-green-600 p-2 w-full rounded'>REGISTER</button>
                  :

                  <button className='bg-green-600 p-2 w-full rounded'>LOGIN</button>

              }


            </div>


            {/* google authentication */}

            <div className='my-5 text-center' >
              {
                registerURL ?
                  <p className="text-blue-500">Already A user? <Link to={'/login'} className='underline ms-3'>Login</Link></p> :
                  <p className="text-blue-500">New User? <Link to={'/register'} className='underline ms-3' >Register</Link></p>


              }

            </div>
          </form>



        </div>


      </div>

    </div>
  )
}

export default Auth