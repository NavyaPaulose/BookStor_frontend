import { Route, Routes } from "react-router-dom"

import Home from "./users/pages/Home"
import Auth from "./pages/Auth"
import Pnf from "./pages/Pnf"
import Preloader from "./components/Preloader"
import { useEffect, useState } from "react"
import AllBooks from "./users/pages/AllBooks"
import Contact from "./users/pages/Contact"
import Careers from "./users/pages/Careers"
import Profile from "./users/pages/Profile"
import AdminHome from "./admin/pagers/AdminHome"
import AdminBooks from "./admin/pagers/AdminBooks"
import AdminCareers from "./admin/pagers/AdminCareers"
import AdminSettings from "./admin/pagers/AdminSettings"
import ViewBook from "./users/pages/ViewBook"
import PaymentSuccess from "./users/pages/PaymentSuccess"
import PaymentErrror from "./users/pages/PaymentErrror"



function App() {
  const [isLoading,setIsLoading] = useState(true)

useEffect(()=>{
  setTimeout(()=>{
    setIsLoading(false)
  },7000)
},[])


  return (
    <>
    
     <Routes>
      <Route path='/' element={isLoading ? <Preloader/>:<Home/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/register' element={<Auth register/>}/>
      <Route path='/all-books' element={<AllBooks/>}/>
      <Route path='/contact' element={<Contact/>}/>
      {/* <Route path='/carrers' element={<Careers/>}/> */}
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/view-book/:id' element={<ViewBook/>}/>

      
      
      
      
      
      <Route path='/admin-home' element={isLoading ? <Preloader/>:<AdminHome/>}/>
      
      <Route path='/admin-books' element={<AdminBooks/>}/>
            {/* <Route path='/admin-carrers' element={ <AdminCareers/>}/> */}
       <Route path='/admin-settings' element={<AdminSettings/>}/>
        
      <Route path='/payment-success' element={<PaymentSuccess/>}/>
      <Route path='/payment-error' element={<PaymentErrror/>}/>



      <Route path='/*' element={<Pnf/>}/>
     </Routes>
    
    </>
  )
}

export default App
