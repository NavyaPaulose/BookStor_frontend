import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { faPenNib } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'
import { updateProfileAPI } from '../../services/allApi'
import { serverURL } from '../../services/serverURL'
import { adminProfileUpdateStatusContext } from '../../context/ContexShare'



const AdminSettings = () => {
  const [adminDetails,setAdminDetails]=useState({
    username:"",
    password:"",
    cPassword:"",
    profile:""
  })
  const[preview ,setPreview] = useState("")
  const [token, setToken] = useState("")
  const [existingImg,setExistingImg]= useState("")
  const [updateStatus,setUpdateStatus]=useState({})
  const {setAdminProfileUpdateStatus}=useContext(adminProfileUpdateStatusContext)
  console.log(adminDetails);
  const handleAddFile=(e)=>{
  //  console.log(e.target.files[0]);
  setAdminDetails({...adminDetails,profile:e.target.files[0]})
  if(e.target.files[0]!=""){
    const url= URL.createObjectURL(e.target.files[0])
    setPreview(url)
  }
  }
  console.log(preview);

  const handleReset=()=>{
    if(sessionStorage.getItem("token")){
      // const token= sessionStorage.getItem("token");
      // setToken(token)
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      console.log(user);
      setAdminDetails({username:user.username,password:user.password,cPassword:user.password})
      setExistingImg(user.profile)}
    setPreview("")
  }

  const handleAdd=async ()=>{
    const {username,password,cPassword,profile} = adminDetails
    console.log(username,password,cPassword,profile);
    if(!username||!password||!cPassword){
      toast.info('please add complete data')
    }
    else{
      if (password != cPassword) {
        toast.warning("Password Must Match ")
    } else {
        if (preview) {
         
            console.log(adminDetails);
            const reqbody = new FormData()

            for (let key in adminDetails) {
                reqbody.append(key, adminDetails[key])
            }

            const reqHeader = {
                "Authorization": `Bearer ${token}`
            };

            const result = await updateProfileAPI(reqbody, reqHeader)
            console.log(result);
            if(result.status == 200){
                toast.success("Profile Updated SuccessFully!!")
                sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                setUpdateStatus(result.data)
                setAdminProfileUpdateStatus(result.data)
            }else{
                toast.error("Something Went Wrong!!!")
                setUpdateStatus(result)
            }

        }else{
            const reqHeader = {
                "Authorization": `Bearer ${token}`
            };

            const result = await updateProfileAPI({username,password,profile:existingImg},reqHeader)
            console.log(result);
            if(result.status == 200){
                toast.success("Profile Updated SuccessFully!!")
                sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                setUpdateStatus(result.data)
                setAdminProfileUpdateStatus(result.data)

            }else{
                toast.error("Something Went Wrong!!!")
                setUpdateStatus(result)
            }
        }
    }
    }
    
    
    
   
  }

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const token= sessionStorage.getItem("token");
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      console.log(user);
      setAdminDetails({username:user.username,password:user.password,cPassword:user.password})
      setExistingImg(user.profile)
   
    }
   
  },[updateStatus])
  console.log(existingImg);
  return (
    <>
    <AdminHeader/>
    <div className="grid grid-cols-[18rem_1fr] min-h-screen">
    <div className='bg-blue-100 flex flex-col items-center'>
          <AdminSideBar/>
        </div>
      <div className="w-full">
    <div className="text-3xl font-serif text-center mt-6 mb-4">Settings</div>
 <div className='grid grid-cols-2 py-10 px-8'>
      <div className='flex flex-col justify-center gap-4 '>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex in, et ab iusto excepturi repellat neque ratione sunt nesciunt. Molestias, quaerat? Error dolore ipsum fuga, maxime similique ut commodi adipisci!</p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor, fuga suscipit fugiat impedit nemo architecto beatae vitae consequuntur laudantium nisi odio ex deserunt omnis unde temporibus maiores saepe, obcaecati ab!</p>
      </div>

   <div className='flex flex-col justify-center gap-4 '  >
         
   <div className="bg-gray-500 text-center p-5">
  <label htmlFor="imgFile" className="cursor-pointer flex flex-col items-center justify-center relative">
    <input onChange={(e)=>handleAddFile(e)} id="imgFile" type="file" style={{ display: 'none' }} />
   { existingImg ==""?<img
      src={preview? preview :"https://cdn-icons-png.freepik.com/512/5951/5951752.png"}
      alt="User"
      className="w-[150px] h-[150px] rounded-full object-cover"
    />
    :
    <img
      src={preview? preview :`${serverURL}/upload/${existingImg}`}
      alt="User"
      className="w-[150px] h-[150px] rounded-full object-cover"
    />}
    <div className="absolute bottom-0 right-[35%] text-amber-500 p-2 bg-white rounded-full shadow-md">
      <FontAwesomeIcon icon={faPenNib} className="text-blue-400" />
    </div>
  </label>

  <div className="mb-3 w-full px-5">
    <input
      type="text"
      value={adminDetails.username}
      onChange={(e)=>setAdminDetails({...adminDetails,username:e.target.value})}
      placeholder="UserName"
      className="p-2 border border-gray-400 bg-white rounded placeholder-gray-500 w-full"
    />
  </div>
  <div className="mb-3 w-full px-5">
    <input
      type="text"
      value={adminDetails.password}
      onChange={(e)=>setAdminDetails({...adminDetails,password:e.target.value})}
      placeholder="PassWord"
      className="p-2 border border-gray-400 bg-white rounded placeholder-gray-500 w-full"
    />
  </div>
  <div className="mb-3 w-full px-5">
    <input
      type="text"
      value={adminDetails.cPassword}
      onChange={(e)=>setAdminDetails({...adminDetails,cPassword:e.target.value})}
      placeholder="Confirm Password"
      className="p-2 border border-gray-400 bg-white rounded placeholder-gray-500 w-full"
    />
  </div>

  <div className="flex justify-center gap-3">
    <button onClick={handleReset} type='button' className="bg-amber-500 rounded p-3 text-black hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500">
      Reset
    </button>
    <button onClick={handleAdd} type='button' className="bg-green-500 rounded p-3 text-black hover:bg-white hover:border hover:border-green-500 hover:text-green-500">
      Submit
    </button>
  </div>
</div>
</div>
</div>
      </div>
    </div>
    <ToastContainer theme='colored' position='top-center' autoClose={2000} />

    <Footer/>
    </>

  )
}

export default AdminSettings