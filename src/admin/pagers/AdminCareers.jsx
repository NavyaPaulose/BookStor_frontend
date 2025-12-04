import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'

const AdminCareers = () => {
  const [jobPost,setJobPost]=useState(true)
  const [applicants,setApplicants]=useState(false)
  return (
     <>
    <AdminHeader/>
    <div className="grid grid-cols-[18rem_1fr] min-h-screen">
      <div className='bg-blue-100 flex flex-col item-center'>
        <AdminSideBar/>
      </div>
<div>
          <h1 className='text-center'>Careers</h1>

{/* tab */}
    <div className="px-10 w-full">
          <div className="flex justify-center items-center my-5 space-x-4">
            <p
              onClick={() => { setJobPost(true); setApplicants(false); }}
              className={jobPost ? 'p-4 text-blue-800 border-b-4 border-blue-800 font-semibold cursor-pointer' : 'p-4 text-black border-b border-gray-200 cursor-pointer'}>
              Job Post
            </p>
            <p
              onClick={() => { setJobPost(false); setApplicants(true); }}
              className={applicants ? 'p-4 text-blue-800 border-b-4 border-blue-800 font-semibold cursor-pointer' : 'p-4 text-black border-b border-gray-200 cursor-pointer'}>
              view Applications
            </p>
          </div>

</div>
 {
  jobPost&&
 
        <div className='flex justify-between'>
          <div>
          <input type="text" placeholder='search' />
          <button className='bg-blue-600'> Search</button>
          </div>
          <button className='bg-green-800 w-20 h-10 me-3 '>AddJob+</button>
          
        </div>
     

       }
</div>
</div>
  
 
    <Footer/>
    </>
  )
}

export default AdminCareers