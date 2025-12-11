import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { FaBook } from 'react-icons/fa6'
import { BarChart, Legend, XAxis, YAxis, CartesianGrid, Tooltip, Bar, ResponsiveContainer } from 'recharts';
import { PieChart, Pie } from 'recharts';


function AdminHome() {


  // dummy data for bargraph
  const data = [
    {
      name: 'Page A',
      uv: 4000,
      pv: 2400,
    },
    {
      name: 'Page B',
      uv: 3000,
      pv: 1398,
    },
    {
      name: 'Page C',
      uv: 2000,
      pv: 9800,
    },
    {
      name: 'Page D',
      uv: 2780,
      pv: 3908,
    },
    {
      name: 'Page E',
      uv: 1890,
      pv: 4800,
    },
    {
      name: 'Page F',
      uv: 2390,
      pv: 3800,
    },
    {
      name: 'Page G',
      uv: 3490,
      pv: 4300,
    },
  ];

  // dummy data for piechart

  const data01 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
    { name: 'Group E', value: 278 },
    { name: 'Group F', value: 189 },
  ];

  const data02 = [
    { name: 'Group A', value: 2400 },
    { name: 'Group B', value: 4567 },
    { name: 'Group C', value: 1398 },
    { name: 'Group D', value: 9800 },
    { name: 'Group E', value: 3908 },
    { name: 'Group F', value: 4800 },
  ];
  return (
    <div className='min-h-screen'>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>

        <div className="col-span-4 p-10">
          <div className="md:grid grid-cols-3">

            <div className='md:px-4 my-5 md:my-0'>
              <div className='bg-orange-200 p-4 flex items-center justify-center text-3xl rounded '>
                <FaBook className='me-2 text-5xl' />
                <div className='text-center ms-3'>
                  <h1 className='text-xl'>Total No.of Books</h1>
                  <h2 className='text-2xl'>100+</h2>
                </div>
              </div>

            </div>
            <div className='md:px-4 my-5 md:my-0'>
              <div className='bg-red-200 p-4 flex items-center justify-center text-3xl rounded '>
                <FaBook className='me-2 text-5xl' />
                <div className='text-center ms-3'>
                  <h1 className='text-xl'>Total No.of Users</h1>
                  <h2 className='text-2xl'>100+</h2>
                </div>
              </div>

            </div>
            <div className='md:px-4 my-5 md:my-0'>
              <div className='bg-yellow-200 p-4 flex items-center justify-center text-3xl rounded '>
                <FaBook className='me-2 text-5xl' />
                <div className='text-center ms-3'>
                  <h1 className='text-xl'>Total Employees</h1>
                  <h2 className='text-2xl'>100+</h2>
                </div>
              </div>

            </div>

          </div>


          {/* charts */}
          <div className="md:grid grid-cols-2 mt-10 p-5 text-lg">
            <div>
              Book Purchasing Ratio
            </div>

            <div>
              Growth Ratio-(Yearly)
            </div>


          </div>



          {/* charts diagram */}
          <div className="md:grid grid-cols-2 mt-2 px-5 text-lg">
            <div>

              {/* bar chart */}
              <ResponsiveContainer width={'80%'} height={'300'}>
                <BarChart responsive data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="pv" fill="#8884d8" />
                  <Bar dataKey="uv" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>



            </div>

            <div>

              {/* piechart */}
            <ResponsiveContainer width={'50%'} height={'300'}>
                <PieChart
                >
                  <Pie
                    data={data01}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius="50%"
                    fill="#8884d8"
  
                  />
                  <Pie
                    data={data02}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="60%"
                    outerRadius="80%"
                    fill="#82ca9d"
                    label
  
                  />
                </PieChart>
            </ResponsiveContainer>
            </div>


          </div>






        </div>
      </div>
    </div>
  )
}

export default AdminHome