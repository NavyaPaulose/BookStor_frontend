import React, { useContext, useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { faPenNib } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'
import { updateUserProfileAPI } from '../../services/allApi'
import { serverURL } from '../../services/serverURL'
import { userProfileUpdateStatusContext } from '../../context/ContexShare'

const EditProfile = () => {
  const [offCanvasStatus, setOffCanvasStatus] = useState(false)
  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
    cPassword: "",
    bio: "",
    profile: ""
  })
  const [existingImg, setExistingImg] = useState("")
  const [preview, setPreview] = useState("")
  const [token, setToken] = useState("")
  const{setuserProfileUpdateStatus} = useContext(userProfileUpdateStatusContext)

  //console.log(userDetails);
  const handleReset = async () => {
    const user = JSON.parse(sessionStorage.getItem("existingUser"))
    setUserDetails({ username: user.username, password: user.password, cPassword: user.password, bio: user.bio })
    setExistingImg(user.profile)
    setPreview("")
  }


  const handleSubmit = async () => {
    const {username,password,cPassword,bio,profile}=userDetails
    console.log(username,password,cPassword,bio,profile);
   if(!username||!password||!cPassword||!bio){
    toast.info("please fill the data completely")
   }
    else{
      if(password!=cPassword){
        toast.warning("password must match")
      }else{
         if(preview){
             console.log(userDetails);
             const reqBody= new FormData()
             for(let key in userDetails){
              reqBody.append(key,userDetails[key])
             }
             const reqHeader= {
              "Authorization":`Bearer ${token}`
             }
             const result= await updateUserProfileAPI(reqBody,reqHeader)
             console.log(result);
             if(result.status==200){
              toast.success("Profile Updated SuccessFully!!")
        sessionStorage.setItem('existingUser',JSON.stringify(result.data))
           handleReset()
           setOffCanvasStatus(false)
           setuserProfileUpdateStatus(result.data)
             }
             else{
              toast.error("Something Went Wrong!!!")
             
          }

         }else{
          const reqHeader = {
              "Authorization": `Bearer ${token}`
          };

          const result = await updateUserProfileAPI({username,password,profile:existingImg,bio},reqHeader)
          console.log(result);
          if(result.status == 200){
              toast.success("Profile Updated SuccessFully!!")
              sessionStorage.setItem("existingUser",JSON.stringify(result.data))
     
          

          }else{
              toast.error("Something Went Wrong!!!")
              setUpdateStatus(result)
              setuserProfileUpdateStatus(result.data)
          }
      }
         
      }
    }

  }
  const handleUploadImage=(e)=>{
    setUserDetails({...userDetails,profile:e.target.files[0]})
    const url = URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      setToken(token)
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetails({ username: user.username, password: user.password, cPassword: user.password, bio: user.bio })
      setExistingImg(user.profile)
    }

  }, [])
  return (
    <>
      <div>
        <button onClick={() => setOffCanvasStatus(true)} className='border bg-white text-blue-500 rounded border-blue-500 p-3 hover:bg-blue-800 hover:text-white'>
          <FontAwesomeIcon icon={faPenToSquare} /> Edit
        </button>
      </div>
      {
        offCanvasStatus &&
        <div>
          <div className='fixed inset-0 bg-gray-500/75 transition-opacity w-full h-full ' onClick={() => setOffCanvasStatus(false)}></div>
          <div className='bg-white w-90 h-full z-50 fixed top-0 left-0'>
            <div className=' bg-gray-900 px-3 py-4 flex justify-between text-white text-2xl'>
              <h1>Edit User profile</h1>
              <FontAwesomeIcon icon={faXmark} onClick={() => setOffCanvasStatus(false)} />
            </div>
            <div className='flex justify-center items-center flex-col mt-5'>
              <label htmlFor="imgFile">
                <input id='imgFile' type="file" style={{ display: 'none' }} 
                 onChange={(e)=>handleUploadImage(e)}/>
                {existingImg==""?
                 <img src={preview?preview:"https://cdn-icons-png.freepik.com/512/5951/5951752.png"} alt="no img" style={{ width: '150px', height: '150px' }} />
                :
                existingImg?.startsWith('https://lh3.googleusercontent.com/') ?
                <img src={preview?preview :existingImg} alt="no img" style={{ width: '150px', height: '150px' }} />
                :
                <img src={preview?preview:`${serverURL}/upload/${existingImg}`} alt="" style={{ width: '150px', height: '150px' }} />
                }
                <div className='text-amber-500 p-4 rounded' style={{ marginLeft: '110px', marginTop: '-50px' }}>
                  <FontAwesomeIcon icon={faPenNib} className='text-blue-400' /></div>
              </label>



              <div className='mb-3 ms-2 w-full px-5'>
                <input value={userDetails?.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='UserName' className='p-2 border border-gray-400 bg-white rounded placeholder-gray-500 w-full' />
              </div>
              <div className='mb-3 ms-2 w-full px-5'>
                <input value={userDetails?.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="text" placeholder='PassWord' className='p-2 border border-gray-400 bg-white rounded placeholder-gray-500 w-full' />
              </div>
              <div className='mb-3 ms-2 w-full px-5'>
                <input value={userDetails?.cPassword} onChange={(e) => setUserDetails({ ...userDetails, cPassword: e.target.value })} type="text" placeholder='Confirm Password' className='p-2 border border-gray-400 bg-white rounded placeholder-gray-500 w-full' />
              </div>
              <div className='mb-3 ms-2 w-full px-5'>
                <textarea value={userDetails?.bio} onChange={(e) => setUserDetails({ ...userDetails, bio: e.target.value })} rows={5} type="text" placeholder='bio ' className='p-2 border border-gray-400 bg-white rounded placeholder-gray-500 w-full' />
              </div>

            </div>
            <div className='flex justify-center'>
              <button onClick={handleReset} type='button' className='bg-amber-500 rounded p-3 text-black hover:bg-white hover:border hover:border-amber-500 hover:text-amber-500'>Reset</button>
              <button onClick={handleSubmit} type='button' className='ms-3 bg-green-500 rounded p-3 text-black hover:bg-white hover:border hover:border-green-500 hover:text-green-500'>Submit</button>
            </div>
          </div>

        </div>

      }
          <ToastContainer
           theme='colored' position='top-center' autoClose={2000} />

    </>
  )
}

export default EditProfile