import React from 'react'
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Header from '../components/Header';


function Home() {
  return (
    <>
    <Header/>

      {/* landing part */}

      <div style={{ minHeight: '700px' }} className='flex flex-col justify-center items-center bg-[url(/la.webp)] bg-cover bg-center'>
        <div style={{ minHeight: '700px', backgroundColor: 'rgb(0,0,0,0.5)' }} className=' w-full flex flex-col justify-center items-center  text-white' >
          <h1 className='text-5xl font-bold'>Wonderful Gifts</h1>
          <h2>Gift your Family and Friends a Book</h2>
          <div className='mt-5 flex justify-center items-center'>
            <input type="text" placeholder='Search a Book' className=' w-100 bg-white h-8  p-5 rounded-3xl text-black placeholder-gray-700' />
            <button className='btn'><FaSearch className='text-2xl text-black' style={{ marginLeft: '-40px' }} /></button>
          </div>
        </div>
      </div>

      {/* new arrival */}


      <section className='  md:px-40 my-5 p-5  flex flex-col justify-center items-center'>
        <h1 className="font-bold text-2xl">NEW ARRIVALS</h1>
        <h1 className="my-2 text-4xl">Explore Our Latest Collections</h1>

        <div className='md:grid grid-cols-4 w-full my-10'>
          
          {/* duplicated  book card */}

          <div className='shadow rounded p-3 m-4  md:my-0'>
            <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

            <div className=' flex flex-col justify-center items-center mt-4'>
              <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
              <p>Title</p>
              <p>$ 12</p>
            </div>
          </div>
          <div className='shadow rounded p-3 m-4  md:my-0 '>
            <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

            <div className=' flex flex-col justify-center items-center mt-4'>
              <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
              <p>Title</p>
              <p>$ 12</p>
            </div>
          </div>
          <div className='shadow rounded p-3 m-4  md:my-0'>
            <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

            <div className=' flex flex-col justify-center items-center mt-4'>
              <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
              <p>Title</p>
              <p>$ 12</p>
            </div>
          </div>
          <div className='shadow rounded p-3 m-4  md:my-0'>
            <img width={'100%'} src="https://marketplace.canva.com/EAFY729lDrY/1/0/1003w/canva-brown-mystery-novel-book-cover-4DDntvlI-Fc.jpg" alt="book" />

            <div className=' flex flex-col justify-center items-center mt-4'>
              <h3 className='text-blue-800  font-bold text-xl'>Author</h3>
              <p>Title</p>
              <p>$ 12</p>
            </div>
          </div>

        </div>



        <div className='text-center my-10'>
          <Link to={'/books'} className='bg-blue-600 p-3 rounded-xl text-white font-bold text-lg'>Explore More..</Link>
        </div>



      </section>
      {/* author */}

      <section className=' md:grid grid-cols-2 items-center gap-60 p-5 md:px-40'>

        <div className='text-center'>
          <h1 className='text-3xl font-bold'>FEATURED AUTHORS</h1>
          <h3 className='text-xl'>Captivates With Every Word</h3>
          <div className="my-5 text-justify">
            <p>Welcome to our booklystore platform designed not just for readers, but built especially for authors.
              We provide a powerful, easy-to-use space where authors can showcase their work, connect with readers, and manage their entire publishing presence in one place.</p>

            <p className='text-justify my-3' ><span  className='font-bold'>1. Create & Manage Author Profile: </span>

              Authors get a beautiful personal profile page with their photo, bio, genres, social links, and portfolio of books</p>

            <p className='text-justify my-3'>
              <span  className='font-bold'>  2. Publish & Update Books Easily: </span>
              Upload new books with covers, descriptions, pricing, and tags. Update anytime — no technical skills needed.
            </p>

            <p className='text-justify my-3'>
              <span  className='font-bold'> 3. Track Book Performance: </span>
              View real-time analytics like:

              Total views

              Purchase statistics

              Reader ratings & reviews

              Trending books

            </p>

           <p>
              <span className='font-bold'> 4. Engage with Your Readers: </span>
              Respond to reviews, share announcements, post updates, and build a loyal reader fanbase.
           </p>

            <p className='text-justify my-3'>
              <span  className='font-bold'> 5. Secure Royalties & Sales Insights: </span>
              Access clear breakdowns of book sales, earnings, and payout schedules — fully transparent.
            </p>

            <p className='text-justify my-3' >
              <span  className='font-bold'> 6. Collaborate & Grow: </span>
              Join author communities, participate in events, and collaborate with publishers or other writers in the platform
            </p>
          </div>

        </div>

        <div>
          <img src="https://cdn.britannica.com/70/231370-050-761E7264/British-writer-Alan-Moore-2013.jpg" alt="author"  className='h-140'/>
        </div>

      </section>
      {/* testimony */}

      <section className="flex flex-col justify-center items-center p-5 md:px-40 ">
        <h1 className="font-bold text-2xl">TESTIMONIALS</h1>
        <h1 className="my-2 text-4xl">See What Others Are Saying</h1>
        <div className="my-5 flex flex-col items-center justify-center">
          <img height={'200px'} width={'200px'} style={{borderRadius:'50%'}}  src="https://img.freepik.com/premium-photo/passport-photo-man-welldressed-caucasian-businessman-suit-tie-smiling-id-portrait_817921-61256.jpg?w=360" alt="user"  />
          <h1 className='my-3 font-bold'>Martin Prakkatt</h1>
          <p className="text-justify my-3">This bookstore has completely transformed my reading experience. The website is easy to navigate, book delivery is always fast, and the recommendations feel perfectly personalized. I’ve discovered so many new authors and genres through this platform. The prices are affordable, customer service is reliable, and the overall experience is smooth from browsing to checkout. It has truly become my favorite and most trusted place to buy books online.I absolutely love shopping from this bookstore. The collection is huge, the search is fast, and every book I’ve ordered has arrived in perfect condition. I also enjoy the curated lists and user reviews—they make choosing my next read so much easier. This platform feels reliable, affordable, and reader-friendly in every way, and I find myself returning again and again</p>

        </div>
        
      </section>
    </>
  )
}

export default Home