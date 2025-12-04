import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { faInstagram, faXTwitter, faFacebook, faLinkedin } from '@fortawesome/free-brands-svg-icons'

const Footer = () => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 bg-black text-white w-full p-8 gap-8">
        <div className="px-5">
          <h2 className="font-bold mb-4">About Us</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Debitis earum esse dolores fuga repellat nemo alias facilis perspiciatis ad. Qui blanditiis consequatur quidem! Nulla non recusandae a laborum quia? Beatae!
          </p>
        </div>

        <div className="px-5">
          <h2 className="font-bold mb-4">Newsletter</h2>
          <p>Stay updated with our latest trends</p>
          <div className="flex items-center mt-3">
            <input 
              type="text" 
              placeholder="Enter your email" 
              className="p-2 border rounded-l bg-white text-black flex-grow" 
            />
            <button className="bg-yellow-300 p-2 rounded">
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>

        <div className="px-5">
          <h2 className="font-bold mb-4">Follow Us</h2>
          <p>Let us be social</p>
          <div className="flex space-x-4 mt-3 text-xl">
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faXTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faLinkedin} />
          </div>
        </div>
      </div>
      <div className="bg-black text-white text-center p-4">
        <p>&copy; 2024 Your Company. All rights reserved.</p>
      </div>
    </>
  )
}

export default Footer;
