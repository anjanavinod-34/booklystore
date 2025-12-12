import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';




function Auth({ registerURL }) {

  const [viewPassword, setViewPassword] = useState(false)

  const [userDetails, setUserDetails] = useState({
    username: "", email: "", password: ""
  })

  const [invalidUsername, setInvalidUsername] = useState(false)
  const [invalidEmail, setInvalidEmail] = useState(false)
  const [invalidPassword, setInvalidPassword] = useState(false)



  // validating each input tags in auth page

  const validateInputs=(inputTag)=>{
    // console.log(inputTag);
     const {name,value}=inputTag
    //  console.log(name,value);



    //  username---->   /^[A-Za-z _]{3,16}$/
    //  email-------->   /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/
    //  password----->  /^.{6,}$/

    // console.log(!!value.match(/^[a-zA-Z ]{3,16}$/))
    //  console.log(!!value.match(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/))
    //  console.log(!!value.match(/^.{6,}$/));
     


     if(name=='username'){
      setUserDetails({...userDetails,username:value})
      if(!!value.match(/^[a-zA-Z ]{3,16}$/)){
        setInvalidUsername(false)
      }
      else{
        setInvalidUsername(true)
      }

      
     }
     else if(name=='email'){
      setUserDetails({...userDetails,email:value})
      if(!!value.match(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)){
        setInvalidEmail(false)
      }
      else{
        setInvalidEmail(true)
      }

     }

     else if(name=='password')
     {
       setUserDetails({...userDetails,password:value})
      if(!!value.match(/^.{6,}$/)){
        setInvalidPassword(false)
      }
      else{
        setInvalidPassword(true)
      }


     }

    




     
    

  }


  const handleRegister=(e)=>{
    e.preventDefault()
    const {username,email,password}=userDetails
    if(username && email && password){
             toast.success("api call")
    }
    else{
      toast.warning("Please fill the form completely!!!");
      
    }

  

  }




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
              <>
                <input onChange={e=>validateInputs(e.target)} name='username' type="text" className=' w-full bg-white p-2 text-black placeholder-gray-600 rounded my-5' placeholder='Username' />
              {
                invalidUsername && 
                  <div className='text-sm text-yellow-400 mb-3' >*Invalid Username</div>
              }

              </>
            }

            {/* email */}

            <>
              <input  onChange={e=>validateInputs(e.target)}  name='email' type="text" className=' w-full bg-white p-2 text-black placeholder-gray-600 rounded mb-5' placeholder='Email' />
              {
                invalidEmail && <div className='text-sm text-yellow-400  mb-3'>*Invalid Email</div>
              }
            </>


            {/* password */}

            <>

              <div className='flex items-center '>

                <input  onChange={e=>validateInputs(e.target)}  name='password'  type={viewPassword ? "text" : "password"} className='w-full bg-white p-2 text-black placeholder-gray-600 rounded mb-5' placeholder='Password' />


                {
                  viewPassword ?
                    <FaEyeSlash onClick={() => { setViewPassword(!viewPassword) }} className='text-gray-400' style={{ marginLeft: '-30px', marginTop: "-20px" }} />
                    :
                    <FaEye onClick={() => { setViewPassword(!viewPassword) }} className='text-gray-400' style={{ marginLeft: '-30px', marginTop: "-20px" }} />
                }


              </div>
             {invalidPassword &&  <div className='text-sm text-yellow-400 mb-3'>*Invalid Password</div>}
            </>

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
                  <button  onClick={handleRegister}  className='bg-green-600 p-2 mt-4 w-full rounded'>REGISTER</button>
                  :

                  <button className='bg-green-600 p-2 mt-4 w-full rounded'>LOGIN</button>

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
      <ToastContainer position='top-center' autoClose={3000} theme='colored'/>

    </div>
  )
}

export default Auth