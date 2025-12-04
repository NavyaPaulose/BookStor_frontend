import React from 'react'
import { useNavigate } from 'react-router-dom'

const AdminHeader = () => {
    const navigate=useNavigate()
    const logout=()=>{
        sessionStorage.removeItem("existingUser")
        sessionStorage.removeItem("token")
        navigate('/')
    }
    return (
        <>
            <div className='flex justify-between px-20 p-3 '>
                <div className='flex items-center'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJGD_w8wCwaRyPu8hSz1HujSeb6egGeadDQw&s"
 alt="bookStore"  style={{width:'50px',height:'50px'}}/>
                    <h1 className='ms-3 font-medium text-2xl'>BOOKStore</h1>
                </div>
                <button onClick={logout} className='px-py-2 border border-black rounded   hover::text-black'>
                  LogOut
                </button>
            </div>
            <marquee behavior="" direction="left" className='p-3 bg-gray-900 text-white'>
                <p>Welcome,Admin youre all set to manage and monitor the system. lets go to work</p>
            </marquee>
        </>
    )
}

export default AdminHeader