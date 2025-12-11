import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className='min-h-screen md:px-20 text-center flex flex-col justify-center items-center'>

    
       
        <img width={'500px'} src="https://assets.dochipo.com/editor/animations/404-error/34436078-a766-4673-b05a-1a30bdf86537.gif" alt="" />
         <p className='mb-5'>Oh No!!!</p>
         <h2 className='font-bold text-3xl '>Looks Like You are Lost!!!</h2>
         <h3 className='font-medium text-2xl mb-3'>The Page you are looking for is not availiable!!</h3>
         <Link to={'/'} className='bg-green-800 text-white px-3 py-2 rounded mb-5'>Home</Link>
      
      

    </div>
  )
}

export default Pnf