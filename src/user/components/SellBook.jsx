import React from 'react'

function SellBook() {
    return (
        <div className='p-10 my-20 mx-5 bg-gray-200'>
            <h1 className="text-4xl font-medium text-center">Book Details</h1>
            <div className="md:grid grid-cols-2 mt-10 w-full text-lg" >
                <div className="px-3">
                    <div className="mb-3">
                        <input placeholder='Book Title' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='Author' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='No. of Pages' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='Image URL ' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='Original Price' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='Discount Price' type="text" className="w-full p-2 rounded bg-white" />
                    </div>

                    <div className="mb-3">
                        <textarea placeholder='Abstract ' rows={4} type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                </div>

                <div className="px-3">
                    <div className="mb-3">
                        <input placeholder='Publisher' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='Language' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='ISBN' type="text" className="w-full p-2 rounded bg-white" />
                    </div>
                    <div className="mb-3">
                        <input placeholder='Category' type="text" className="w-full p-2 rounded bg-white" />
                    </div>

                    {/* upload file */}

                    <div className="mb-3 flex items-center justify-center">
                        <label htmlFor="uploadProfile">
                            <input type="file" id='uploadProfile' hidden />
                            <img width={'250px'} height={'250px'} src="/bg.png" alt="" />
                        </label>
                    </div>

                </div>

            </div>


{/* reset and submit button */}
            <div className='p-3 w-full flex  md:justify-end  justify-center mt-8 '>
                <button className="py-2 px-3 rounded bg-gray-600 text-white  hover:bg-white hover:text-gray-600">RESET</button>
                <button className="py-2 px-3 rounded bg-blue-600 text-white hover:bg-white hover:text-blue-600 ms-2">SUBMIT</button>

            </div>

        </div>
    )
}

export default SellBook