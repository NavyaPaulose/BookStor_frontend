import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faPhone } from '@fortawesome/free-solid-svg-icons'
import { faEnvelopesBulk } from '@fortawesome/free-solid-svg-icons'
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons'


const Contact = () => {
  return (


    <>
      <Header />
      <div className='mt-5 '>
        <h1 className='text-center text-3xl  '>Contacts</h1>
        <p className='mt-3 max-w-6xl text-center mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam nemo tempora eveniet excepturi, esse deleniti quod quisquam mollitia unde voluptas recusandae temporibus natus incidunt ratione odit beatae error, dolorum possimus!</p>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-3 max-w-6xl mx-auto space-x-4 mt-5'>
          <div className='flex gap-3'>
            <FontAwesomeIcon icon={faLocationDot} className='p-3 bg-gray-400 rounded-full ' />
            <p className='mt-2'> 123 Main Street,Apt 4B,<br /> AnyTwon, CA 91234</p>
          </div>

          <div className='flex gap-3' >
            <FontAwesomeIcon icon={faPhone} className='p-3 bg-gray-400 rounded-full ' />
            <p className='mt-2'> +1 (555) 123-4567</p>
          </div>
          <div className='flex gap-3'>
            <FontAwesomeIcon icon={faEnvelopesBulk} className='p-3 bg-gray-400 rounded-full ' />
            <p className='mt-2'>abc@gmail.com</p>
          </div>
        </div>
      </div>

      <div className='grid grid-cols-1 gap-6 md:grid-cols-2  mt-5 max-w-6xl mx-auto '>
        <div className='bg-gray-100 border rounded border-white ms-5  ' style={{ width: '500px', height: '350px' }}>
          <h1 className='text-center font-bold mt-5'>Send Me Message</h1>
          <form className='items-center flex flex-col  justify-center mt-5 space-y-4 w-full' >

            <input type="text" placeholder='Name' className='bg-white rounded w-100 mt-5 p-2' />

            <input type="text" placeholder='Email ID' className='bg-white rounded w-100 p-2' />
            <textarea type="text" placeholder='Message' className='bg-white rounded w-100 p-5' />
            <button className='bg-blue-950 rounded p-2 w-100 text-white'>Send <FontAwesomeIcon icon={faPaperPlane} className='text-white' /></button>
          </form>

        </div>
        <div className='mb-4' >
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48896.023413334726!2d-75.775185517248!3d40.00841488384103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6f592ad023e8b%3A0x26fa31aa5bd4fdbe!2sDowningtown%2C%20PA%2019335%2C%20USA!5e0!3m2!1sen!2sin!4v1760432609126!5m2!1sen!2sin"
            width="500" height="350" style={{ border: '0' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
      <Footer />
    </>

  )
}

export default Contact