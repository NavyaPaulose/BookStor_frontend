import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBackward } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

const PaymentSuccess = () => {
  return (
<>
 <Header/>
 <div className='container my-10'>
    <div className='md:grid grid-cols-2 px-20 justify-center items-center flex-col'>
        <div>
            <h1 className='md:text-4xl text-blue-500'>Congratulations</h1>
            <p>thankyou for shopping....Hope u have a good time</p>
            <Link to={'/all-books'}> {" "} <button className='bg-blue-600 px-4 py-3 text-white my-5'>
            <FontAwesomeIcon icon={faBackward} />  </button> </Link>
        </div>
        <div className='flex justify-center items-center'>
            <img src="https://cdn.dribbble.com/userupload/25727579/file/original-9c6d8b3d1984842c178e2f0c9904912e.gif" alt="" />

        </div>
    </div>

 </div>
 <Footer/>
</>
  )
}

export default PaymentSuccess