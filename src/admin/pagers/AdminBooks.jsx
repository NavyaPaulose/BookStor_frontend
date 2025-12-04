import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { allBookAdminAPI, allBookAPI, approveBookAPI, getAllUsersAPI } from '../../services/allApi'

 

const AdminBooks = () => {
  const [booklist, setBookList] = useState(true)
  const [userStatus, setUserStatus] = useState(false)
  const [bookDetails, setBookDetails] = useState([])
  const [token, setToken] = useState("")
  const[approveStatus,setApproveStatus]=useState(false)
  const [allUsers, setAllUsers] = useState([])


  


  const getAllBooksAdmin= async(token)=>{
    const reqHeader={
      Authorization:`Bearer ${token}`
    }
    const result = await allBookAdminAPI(reqHeader);
    console.log(result);
    if(result.status==200){
      setApproveStatus(true)
    }
    if(result.status==200){
      setBookDetails(result.data)
    }

  };
  console.log(bookDetails);

  const approveBooks=async(data)=>{
    console.log(data);
    const reqHeader={
      Authorization:`Bearer ${token}`
    }
    console.log(reqHeader);
    const result= await approveBookAPI(data,reqHeader)
    console.log(result);

  }

  const getAllUsers=async()=>{
    const reqHeader={
      Authorization:`Bearer ${token}`
    };
    const result = await getAllUsersAPI(reqHeader)
    console.log(result);
    setAllUsers(result.data)
  }

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const token= sessionStorage.getItem("token");
      setToken(token)
      getAllBooksAdmin(token)
   
    }
    if(userStatus==true){
      getAllUsers(token)
    }
  },[approveStatus,userStatus,booklist])
  return (
    <>
      <AdminHeader/>
      <div className="grid grid-cols-[18rem_1fr] min-h-screen">
        <div className='bg-blue-100 flex flex-col items-center'>
          <AdminSideBar/>
        </div>
        <div className="w-full">
          <div className="flex justify-center items-center my-5 space-x-4">
            <p
              onClick={() => { setBookList(true); setUserStatus(false); }}
              className={booklist ? 'p-4 text-blue-800 border-b-4 border-blue-800 font-semibold cursor-pointer' : 'p-4 text-black border-b border-gray-200 cursor-pointer'}>
             BookList
            </p>
            <p
              onClick={() => { 
                setBookList(false);
                 setUserStatus(true); }}
              className={userStatus ? 'p-4 text-blue-800 border-b-4 border-blue-800 font-semibold cursor-pointer' : 'p-4 text-black border-b border-gray-200 cursor-pointer'}>
         Users
            </p>
          </div>
          {booklist && 
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-1">
              {  bookDetails?.length>0 ?
bookDetails?.map((item)=>(
<div  className= {item?.status=='sold'?'p-3 shadow-md opacity-58':'p-3 shadow-md'} >
                  <img src={item?.imgurl} alt="Book" className="w-50 h-72 ml-15 object-cover"/>
                  <div className="p-4 text-center">
                    <p className="text-gray-600 font-semibold mb-2">{item?.author}</p>
                    <h3 className="text-xl font-bold mb-2">{item?.title}</h3>
                    <p className="text-green-600 font-semibold">${item?.dprice}</p>
                   { item?.status=="pending" &&
                   <button onClick={()=>approveBooks(item)} className='bg-green-800 text-white w-full p-5'>Approve</button>}
                
                
                 { item?.status=="approved" && 
                  <div className= 'flex justify-end w-full '>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTixSse2LK6ZMsm4ml8lHoL_bCuEO6rsA1nQA&s" 
                 alt ="approved" style={{width:"40px",height:"40px"}} />

                    </div>}
                  </div>
                </div>
))

                
                :
                <p>
                  no bookss.....</p>}
          
            </div>
}
          
          {userStatus && 
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
              
               {allUsers?.length>0 ?
                allUsers?.map((user)=>(
                  <div  className="bg-gray-100 w-full max-w-sm p-6 rounded shadow-md">
                  <h2 className="text-red-600 font-semibold mb-3">ID:{user?._id}` </h2>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className=" flex items-center justify-center ">
                     <img src={user?.profile? user?.profile==""?'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnFRPx77U9mERU_T1zyHcz9BOxbDQrL4Dvtg&s' :`${user?.profile}`:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnFRPx77U9mERU_T1zyHcz9BOxbDQrL4Dvtg&s'} alt='no img' style={{
                      width:'70px',
                      height:'70px',
                      borderRadius:'50%'                     }} />
                    </div>
                    <span className="text-blue-600 font-medium text-lg">{user?.username}</span>
                  </div>
                  <p className="text-red-600 text-sm">{user?.email}</p>
                </div>
                ))
                :
                <p>
                  No users Registered yet..
                </p>
                }
   
            </div>
}
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default AdminBooks
