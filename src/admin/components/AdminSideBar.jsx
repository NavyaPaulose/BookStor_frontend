import React, { useContext, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import { faGear } from '@fortawesome/free-solid-svg-icons'

import { faUserTie } from '@fortawesome/free-solid-svg-icons'
import { faBook } from '@fortawesome/free-solid-svg-icons'
import { useActionData, useNavigate } from 'react-router-dom'
import { serverURL } from '../../services/serverURL'
import { adminProfileUpdateStatusContext } from '../../context/ContexShare'



const AdminSideBar = () => {

    const [homeStatus,setHomeStatus]= useState(false);
    const [booksStatus,setBooksStatus]= useState(false);
    const [carrerStatus,setCarrerStatus]= useState(false);
    const [settingStatus,setSettingStatus]= useState(false);
    const [adminData,setAdminData]=useState({
        username:"",
        profile:""
    })

    const navigate=useNavigate();
    const {adminProfileUpdateStatus}=useContext(adminProfileUpdateStatusContext)
    const filter=(data)=>{
        if(data=='home'){
                navigate('/admin-home')
        }
        else if(data=='books'){
            navigate('/admin-books')
        }
        // else if(data=='career'){
        //     navigate('/admin-carrers')
        // }
        else if(data=='settings'){
            navigate('/admin-settings')
        }else{
            navigate('*')
        }
    }

    useEffect(()=>{
         console.log(location.pathname);
        if(location.pathname=='/admin-home'){
            setHomeStatus(true)
        }
        else if(location.pathname=='/admin-books'){
            setBooksStatus(true)
        }
        else if(location.pathname=='/admin-carrers'){
            setCarrerStatus(true)
        }
        else if(location.pathname=='/admin-settings'){
            setSettingStatus(true)
        }
        else{
            console.log('no such page');
        }

        const user = JSON.parse(sessionStorage.getItem("existingUser"))
        console.log(user);
        setAdminData({username:user.username,profile:user.profile})

    },[adminProfileUpdateStatus])
    return (
        <>
            <img src={adminData.profile=="" ? "https://cdn-icons-png.freepik.com/512/5951/5951752.png":`${serverURL}/upload/${adminData.profile}`} alt="" style={{ width: '150px', height: '150px' }} />
            <h1 className='mt-5 '>{adminData.username}</h1>
            <div className='my-5'>

                <div className='mb-3' onClick={()=>filter('home')}>
                    <input type="radio" id='home' name='filterPage' />
                    {homeStatus}
                    <label htmlFor="
             " className='ms-3'><FontAwesomeIcon icon={faHouse} className='me-3' /> Home</label>
                </div>
                <div className='mb-3' onClick={()=>filter('books')}>
                    <input type="radio" id='allbooks' name='filterPage' />
                    {booksStatus}
                    <label htmlFor="
             " className='ms-3'><FontAwesomeIcon icon={faBook} className='me-3' />AllBooks</label>
                </div>
                {/* <div className='mb-3' onClick={()=>filter('career')}>
                    <input type="radio" id='carrer' name='filterPage' />
                    {carrerStatus}
                    <label htmlFor="
             " className='ms-3'><FontAwesomeIcon icon={faUserTie} className='me-3' />Career</label>
                </div> */}
                <div className='mb-3' onClick={()=>filter('settings')}>
                    <input type="radio" id='settings' name='filterPage' />
                    {settingStatus}
                    <label htmlFor="
             " className='ms-3'><FontAwesomeIcon icon={faGear} className='me-3' /> Settings</label>
                </div>
            </div>
        </>
    )
}

export default AdminSideBar