
import './App.css'



import AdminCollection from './admin/pages/AdminCollection'
import AdminHome from './admin/pages/AdminHome'
import AdminProfile from './admin/pages/AdminProfile'

import Books from './user/pages/Books'
import Contact from './user/pages/Contact'
import Home from './user/pages/Home'
import Profile from './user/pages/Profile'
import View from './user/pages/View'

import Auth from './pages/Auth'
import Pnf from './pages/Pnf'

import Footer from './components/Footer'
import Preloader from './components/Preloader'
import { Route, Routes } from 'react-router-dom'
import { useState } from 'react'












function App() {

  const [loader,setLoader]=useState(true)

  setTimeout(()=>{setLoader(false)},4000)

  return (
    <>

      <Routes>

        <Route path='/admin/home' element={<AdminHome />}></Route>
        <Route path='/admin/collections' element={<AdminCollection />}></Route>
        <Route path='/admin/profile' element={<AdminProfile />}></Route>


        <Route path='/books' element={<Books />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        {/* conditional rendering on home page to view the preloader first */}
        
        <Route path='/' element={loader?<Preloader/>:<Home />}></Route>
        <Route path='/user/profile' element={<Profile />}></Route>
        <Route path='/books/:id/view' element={<View />}></Route>


        <Route path='/login' element={<Auth />}></Route>
        <Route path='/register' element={<Auth registerURL={true} />}></Route>


        <Route path='/*' element={<Pnf />}></Route>




      </Routes>
      <Footer/>

    </>
  )
}

export default App
