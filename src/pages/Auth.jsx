import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import { ToastContainer, toast } from 'react-toastify';
import { googleLoginAPI, loginAPI, registerAPI } from '../services/allApi'
// google login
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode}from 'jwt-decode';


const Auth = ({ register }) => {
  
  const [userdetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
   console.log(userdetails);
   const navigate = useNavigate()

  const handleRegister = async () => {
    const { username, email, password } = userdetails
    if (!username || !email || !password) {
      toast.info('please fill the form completely')

    }
    else {
      const result = await registerAPI({ username, email, password,profile:"" })
      console.log(result);
      if (result.status == 200) {
        toast.success("registeration successfull")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate('/login')
      } else if (result.status == 400) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }
    }
  }
  const handleLogin = async () => {
    const { email, password } = userdetails
    if (!email || !password) {
      toast.info('please fill the form completely')
    }
    else {
      const result = await loginAPI({ email, password })
      console.log(result);
   
      if (result.status == 200) {
        toast.success("Login Successfull....")
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)
        setTimeout(() => {
          if (result.data.existingUser.email == "bookAdmin@gmail.com") {
            navigate('/admin-home')
          } else {
            navigate('/')
          }

        }, 2500);


      }
      else if (result.status == 404) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      } else if (result.status == 401) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      } else {
        toast.error('something went wrong')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }
    }
  }
  const handleGoogleLogin =async (credentialResponse)=>{
    const details = jwtDecode(credentialResponse.credential)
    console.log(details);
    const result = await googleLoginAPI({username:details.name,email:details.email,password:'googlepswd',profile:details.picture})
    console.log(result);

    if(result.status==200){
      toast.success("Login Successfull...")
      sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
      sessionStorage.setItem("token", result.data.token)
      setTimeout(() => {
        if (result.data.existingUser.email == "bookAdmin@gmail.com") {
          navigate('/admin-home')
        } else {
          navigate('/')
        }

      }, 2500);

    }else{
      toast.error('Something went wrong')
    }
  }
  return (
    <>
      <div id='authPage'>
        <div className='md:grid grid-cols-3'>
          <div></div>
          <div className='flex justify-center items-center flex-col mt-5'>
            <h1 className='font-bold text-3xl mt-5'>BOOK STORE</h1>
            <form className='w-full sm:w-100 bg-black my-4 p-10 flex items-center justify-center flex-col'>
              <div style={{ width: '70px', height: '70px', borderRadius: "50%" }} className='border     border-white flex justify-center items-center'>
                <FontAwesomeIcon icon={faUser} className='text-white fa-2x' />
              </div>
              {register ? <h1 className='text-white mt-6 text-3xl'>Register</h1> : <h1 className='text-white mt-6 text-3xl'>Login</h1>}

              {register && <div className='mb-3 w-full mt-4'>
                <input value={userdetails.username}
                  onChange={(e) => setUserDetails({ ...userdetails, username: e.target.value })}
                  type="text"
                  placeholder='UserName'
                  className='p-2 rounded placeholder-gray-400 bg-white w-full' />
              </div>}

              <div className='mb-3 w-full mt-4'>
                <input value={userdetails.email}
                  onChange={(e) => setUserDetails({ ...userdetails, email: e.target.value })}
                  type="text"
                  placeholder='Email id'
                  className='p-2 rounded placeholder-gray-400 bg-white w-full' />
              </div>
              <div className='mb-3 w-full mt-4'>
                <input value={userdetails.password}
                  onChange={(e) => setUserDetails({ ...userdetails, password: e.target.value })}
                  type="text"
                  placeholder='PassWord'
                  className='p-2 rounded placeholder-gray-400 bg-white w-full' />
              </div>
              <div className='mb-5 w-full flex justify-between'>
                <p className=' text-amber-300 ' style={{ fontSize: '10px' }}>*Never Share Your Password With Others</p>
                {!register && <p className='text-white underline' style={{ fontSize: '10px' }}>Forgot Password</p>
                }            </div>
              <div className='mb-2 w-full'>
                {register ? <button type='button' onClick={handleRegister} className='bg-green-800 text-white w-full p-3 rounded'>
                  REGISTER</button> :
                  <button type='button' onClick={handleLogin} className='bg-green-800 text-white w-full p-3 rounded'> LOGIN</button>
                }            </div>
              {!register && <p className='text-white'>--------------------or------------------</p>
              }           {!register && <div className='mb-5 mt-3 flex justify-center items-center w-full '>
                {/* <button  type='button' className='bg-white rounded text-black p-3 w-full'>Sign in with Google</button> */}
                {/* google  */}
                <GoogleLogin width={'320px'}
                  onSuccess={credentialResponse => {
                    console.log(credentialResponse);
                    handleGoogleLogin(credentialResponse)
                  }}
                  onError={() => {
                    console.log('Login Failed');
                  }}
                />
              </div>}
              {register ? <p className='text-white'>Already a User? <Link to={'/login'}>Login...</Link></p> : <p className='text-white'>Are You a New User?<Link to={'/register'}> Register...</Link></p>
              }          </form>
          </div>
          <div></div>

        </div>

      </div>
      <ToastContainer theme='colored' position='top-center' autoClose={2000} />
      <Footer />
    </>
  )
}

export default Auth