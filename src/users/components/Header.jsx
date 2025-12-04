import React, { useContext, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faXTwitter, faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { faAddressCard } from '@fortawesome/free-solid-svg-icons'
import { faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { userProfileUpdateStatusContext } from '../../context/ContexShare'
import { serverURL } from '../../services/serverURL'


const Header = () => {
  const [status, setStatus] = useState(false)
  const [dropDownStatus, setDropDownStatus] = useState(false)
  const [ token,setToken] = useState('') 
  const [ profile,setProfile] = useState('')
  
  const{userProfileUpdateStatus} = useContext(userProfileUpdateStatusContext)

  const navigate= useNavigate()
    const logout=()=>{
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    navigate('/')
}


  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
    
      setProfile(user.profile)}
  },[userProfileUpdateStatus])

  console.log(token);
  return (
    <>
      <div className="bg-white flex justify-between p-4">

        <div className='flex items-center'>
          <img
            className="w-12 h-12 rounded"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJGD_w8wCwaRyPu8hSz1HujSeb6egGeadDQw&s"
            alt="Bookstore logo"
          />
          <h1 className=' flex justify-center text-3xl font-bold  ms-2 md:hidden '>BookStore</h1>
        </div>
        <div className='md:flex justify-center hidden'>
          <h1 className='text-3xl font-bold  ms-5'>BookStore</h1>
        </div>


        <div className="md:flex items-center space-x-4 text-xl hidden">
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faFacebook} />
         {!token ?  <Link to={'/login'}> <button className='border border-black rounded px-3 py-2 ms-3'><FontAwesomeIcon icon={faUser} />Login</button></Link>
         // {/* dropdown */}
            :  
           <div className='relative inline-block text-left'>
            <button type='button' className='inline-flex w-full items-center justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs hover:bg-gray-50'
              id='menu-button'
              aria-expanded="true"
              aria-haspopup='true'
              onClick={() => setDropDownStatus(!dropDownStatus)} >

<img style={{ width:'40px',height:"40px"}}src={profile===""? "https://img.freepik.com/premium-vector/woman-profile-cartoon_18591-58477.jpg":profile?.startsWith('https://lh3.googleusercontent.com/')?profile:`${serverURL}/upload/${profile}`} alt="profile" />
            </button>


            {
              dropDownStatus &&
              <div className='absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-ld ring-1 ring-black/5 focus:outline-hidden'
                role="menu"
                aria-orientation='vertical'
                aria-labelledby='menu-button'
                tabIndex='-1'>
                <div className='py-1' role="none">
                  <Link to={'/profile'}>
                    <p className='block px-4 py-2 text-sm text-gray-700' role='menuItem'
                      tabIndex="-1"
                      id="menu-item"><FontAwesomeIcon icon={faAddressCard} className='me-2' />Profile

                    </p>
                  </Link>
                  <button className='block px-4 py-2 text-sm text-gray-700'
                    role='menuitem'
                    tableIndex='-1'
                    id="menu-item-1">
                    <FontAwesomeIcon icon={faPowerOff} className='me-2' />
                    LogOut

                  </button>
                </div>

              </div>
            }
          </div> }

        </div>
      </div>
      <nav className='p-3 w-full bg-black text-white md:flex justify-center'>

        <div className='flex justify-between px-3 md:hidden'>
          <span onClick={() => setStatus(!status)} className='text-2xl'><FontAwesomeIcon icon={faBars} /></span>
        { !token ? <Link to={'/login'}><button className='border border-black rounded px-3 py-2 ms-3'><FontAwesomeIcon icon={faUser} className='me-2' />Login</button></Link>
         :
         <div className='relative inline-block text-left'>
            <div>
              <button
                type='button'
                className='inline-flex w-full items-center justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs hover:bg-gray-50'
                id='menu-button'
                aria-expanded="true"
                aria-haspopup="true"
                onClick={() => setDropDownStatus(!dropDownStatus)}>
              <img style={{ width:'40px',height:"40px"}} src={profile===""? "https://img.freepik.com/premium-vector/woman-profile-cartoon_18591-58477.jpg":profile?.startsWith('https://lh3.googleusercontent.com/')?profile:`${serverURL}/upload/${profile}`} alt="profile" />
              </button>
            </div>
            {dropDownStatus && 
            <div 
            className='absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md  bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden'
            role='menu'
            aria-orientation='vertical'
            aria-labelledby='menu-button'
            tabIndex="-1">
              <div className='py-1' role='none'>
                
                <Link to={'/profile'}>
                <p className='block px-4 py-2 text-sm text-gray-700'
                role='menuitem'
                tabIndex="-1"
                id="menu-item-0">
                  <FontAwesomeIcon icon={faAddressCard} className='me-2'/>{" "}Profile
                </p>
                </Link>
                <button onClick={logout} type='button' className='block px-4 py-2 text-sm text-gray-700'
                role='menuitem'
                tabIndex="-1"
                id="menu-item-0">
                  <FontAwesomeIcon icon={faPowerOff} className='me-2'/>logOut
              </button>
               
              </div>


            </div>

            }

          </div>} 
     {/* <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png" alt="user login" style={{ width: '40px', height: '30px' }} /> */}
        </div>
        <ul className={status ? "md:flex" : 'md:flex justify-center hidden space-x-5'}>
          <Link to={'/'}>
            <li className='mt-3 mx-4 md:mt-0'>Home</li>

          </Link>
          <Link to={'/all-books'}> <li className='mt-3 mx-4 md:mt-0'>Books</li></Link>
          {/* <Link to={'/carrers'}>
            <li className='mt-3 mx-4 md:mt-0'>careers</li>

          </Link> */}
          <Link to={'/contact'}>
            <li className='mt-3 mx-4 md:mt-0'>contact</li>

          </Link>
        </ul>

      </nav>
    </>

  )
}

export default Header
