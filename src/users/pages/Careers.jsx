import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'
import { faXmark } from '@fortawesome/free-solid-svg-icons'

const Careers = () => {
  const [modal, setModal] = useState(false)

  return (
    <>
      <Header />
      <div>
        <h1 className='text-center text-3xl mt-5'>Carrers</h1>
        <p className='max-w-6xl mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur alias error excepturi deserunt nulla quod. Nobis saepe, debitis exercitationem quaerat ipsa earum deserunt nulla magni ad mt-5ipisci mollitia iure deleniti voluptates. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi at vitae voluptatum eveniet doloremque molestiae rem veritatis in neque excepturi maiores dolorem asperiores nemo quasi nam velit, cum mollitia consectetur!</p>
        <h3 className='mt-9'>Current Openings</h3>

        <div className=' flex justify-center items-center mb-5'>
          <input type="text" placeholder='Job title' className='border  w-100 p-2' />
          <button className='bg-green-700 p-2.5 '>Search</button>

        </div>
        <div className='p-5 mx-auto max-w-3xl shadow-2xl mb-5'>
          <div className='flex justify-between'>
            <h2> Job Title </h2>
            <button onClick={() => setModal(true)} className='bg-blue-600 p-2 rounded mb-3 hover:bg-white'>Apply<FontAwesomeIcon icon={faArrowUpRightFromSquare} className='text-white' /></button>
          </div>
          <hr />
          <div className='space-y-2'>
            <FontAwesomeIcon icon={faLocationDot} /> <span >Location</span>
            <p>Job Type:Senior Level</p>
            <p>Salary:10 lakhs</p>
            <p>Qualification:M-Tech/B-Tech/BCA/MCA</p>
            <p>Experience:5-7</p>
            <p>Description: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestias autem molestiae nisi sapiente. Similique repellendus recusandae veritatis praesentium modi perspiciatis? Similique est officiis voluptate. Eius labore magni amet consequatur est.
              Tenetur voluptatum aspernatur eum odio rerum non nam ea cumque minima. Ipsum nostrum consectetur illum ex necessitatibus nihil provident eos dolorem, neque sunt ullam quibusdam cumque! Enim laboriosam eos neque.</p>

          </div>

        </div>
      </div>
      {modal &&
        <div
          className='relative z-10'
          aria-labelledby='modal-title'
          role='dialog'
          aria-modal='true'
        >
          <div
            className='fixed inset-0 bg-gray-500/75 transition-opacity'
            aria-hidden='true'
          />
          {/* Main flex wrapper covering viewport and centering modal */}
          <div className='fixed inset-0 z-10 w-screen flex items-center justify-center overflow-y-auto'>
            <div className='relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg'>
              {/* title */}
              <div className='bg-gray-900 p-4 flex sm:px-6 justify-between'>
                <h1 className='text-white text-2xl'>Application Form</h1>
                <FontAwesomeIcon icon={faXmark}
                  className='text-white fa-2x'
                  onClick={() => setModal(false)} />
              </div>
              {/* body */}
              <div className='bg-white px-4 pt-3 pb-4 sm:p-6 sm:pb-4'>
                <div className='grid grid-cols-2'>
                  <div className='p-3'>
                    <div className='mb-3'>
                      <input type="text" placeholder='Full Name' className='p-2 border border-gray-400 placeholder-gray-500 w-full' />
                    </div>
                    <div className='mb-3'>
                      <input type="text" placeholder='Email id' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                    </div>
                  </div>
                  <div className='p-3'>
                    <div className='mb-3'>
                      <input type="text" placeholder='Qualification' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                    </div>
                    <div className='mb-3 '>
                      <input type="text" placeholder='Phone' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                    </div>

                  </div>

                 </div>
                  <div className='mb-3 w-full px-3'>
                    <textarea type="text" placeholder='Cover Letter' className='p-2 border border-gray-500 rounded placeholder-gray-500 w-full' />

                  </div>
                  <div className='mb-3 px-3 w-full'>
                    <p className='text-gray-400'>Resume</p>
                    <input type="file" id='fileInput' className='p-2 border border-gray-500 rounded placeholder-gray-500 w-full file:bg-gray-400 file:p-2 file:text-white' />

                  </div>
                </div>
                  <div className='bg-gray-300 px-4 py-3 flex justify-end sm:flex sm:flex-row-revese sm:px-6'>
                    <button
                      type="button"
                      className=' inline-flex w-full justify-center rounded-md bg-green-400 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-white sm:ml-3 sm:w-auto hover:text-black hover:border hover:border-gray-300' >
                      Submit
                    </button>
                    <button
                      type="button"
                      className='mt-3 inline-flex w-full justify-center rounded-md bg-orange-400 px-3 py-2 text-sm. font-semibold text-white shadow-xs ring-1 ring-inset ring-gray-300 sm:w-auto hover:bg-gray-50 hover:text-black sm:mt-0  ' >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>

      

      }
      <Footer />
    </>
  )
}

export default Careers