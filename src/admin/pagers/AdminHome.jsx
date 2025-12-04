import React from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer'
import AdminSideBar from '../components/AdminSideBar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import { faUsers } from '@fortawesome/free-solid-svg-icons'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const AdminHome = () => {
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
    <>
<AdminHeader/>
<div className="grid grid-cols-[18rem_1fr] min-h-screen">
<div className='bg-blue-100 flex flex-col items-center'>
          <AdminSideBar/>
        </div>
<div className='p-5'>
  {/* rechart */}
<div className='md:grid grid-cols-3 gap-6 py-10 px-8'>
      <div className=' flex flex-col items-center rounded-xl text-white bg-blue-700 p-7 space-x-4 mt-5 ml-5'>
       <h1 className='text-lg'><FontAwesomeIcon icon={faBook} className='text-4xl'   />Total no of books</h1>
       <span className="text-2xl font-bold mb-1">100+</span>
      </div>
      <div className='flex flex-col items-center text-white rounded-xl bg-green-900 p-7 space-x-4 mt-5  ml-5'>
       <h2 className='text-lg'><FontAwesomeIcon icon={faUsers} className='text-4xl ' />Total no of Users</h2>
       <span className="text-2xl font-bold mb-1">100+</span>
      </div> 

      <div className='flex flex-col items-center text-white rounded-xl  bg-yellow-500 p-7 space-x-4 mt-5  ml-5 '>
       <h1 className='text-lg '><FontAwesomeIcon icon={faBook} className='text-3xl'  />Total noof Employees</h1>
       <span className="text-2xl font-bold mb-1">100+</span>
      </div>


    </div>
    <div className='md:grid grid-cols-2 mt-10 '>
<div className='w-full h-80'>
<ResponsiveContainer width='100%' height='100%'> {/* make barchar responsive with parent tag  */}
  <BarChart   data={data}> {/* indicate the chart-data-attribute hold */}
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis/>
      <Tooltip />
      <Legend />
      <Bar dataKey="pv" fill="#8884d8"  />
      <Bar dataKey="uv" fill="#82ca9d"  />
    </BarChart>
</ResponsiveContainer>
</div>
<div className='w-full h-80'>
<ResponsiveContainer width='100%' height='100%'>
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
<Footer/>
    </>
  )
}

export default AdminHome