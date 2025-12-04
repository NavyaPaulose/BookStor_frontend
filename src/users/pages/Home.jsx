import React, { useContext, useEffect, useState } from 'react'
import Header from '../../users/components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { homeBookAPI } from '../../services/allApi'
import { toast, ToastContainer } from 'react-toastify'
import { searchKeyContext } from '../../context/ContexShare'


const Home = () => {
  const[homeBook,setHomeBook]=useState([])
  const {searchKey,setSearchKey}= useContext(searchKeyContext)
  const navigate=useNavigate()


  const getAllBook=async()=>{
      const result = await homeBookAPI()
      if(result.status==200){
        setHomeBook(result.data)
      }
  }
  console.log(homeBook);

const handleSearch=()=>{
  console.log("inside search");
  const token=sessionStorage.getItem("token")

  if(searchKey==""){
    toast.info("please enter the title of any book")
  }else if(!token){
    toast.info("please login!!")
    setTimeout(()=>{
      navigate('/login')
    },2500)
  }else if(searchKey&& token){
    navigate('/all-books')
  }else{
    toast.error("something went wrong...!!!")
  }
}

  useEffect(()=>{
    setSearchKey("")
    getAllBook()
  },[])
  return (
   <>
  <Header/>
   <header className='flex justify-center items-center'>
    <div id='main' className='flex justify-center items-center'>
      <div className='md:grid grid-cols-3 w-full'>
  <div></div>
  <div className='text-white flex justify-center items-center flex-col'>
    <h3 className='text-5xl'>WonderFull Gifts</h3>
    <p>Give your family friends a book</p>
    <div className='flex mt-30 w-full '>
    <input onChange={e=>setSearchKey(e.target.value)} type="text" placeholder='search Books' className= 'border rounded-3xl px-4 py-2  bg-white text-black placeholder-gray-400 w-full' />
    <FontAwesomeIcon icon={faMagnifyingGlass} className='text-black' style={{marginTop:'11px', marginLeft:"-30px"}} onClick={handleSearch} />
  </div>
  </div>
  <div></div>
      </div>
       </div>
   </header>
   <section className=' flex justify-center items-center flex-col md:p-10 md:px-40 p-5 '>
    <h2 className='text-xl font-bold'>NEW ARRIAVALS</h2>
    <h4>Explore Our Latest Collection</h4>
    <div className='grid grid-cols-4 w-full'>
    { homeBook ?.length>0 ?
    homeBook ?.map((item)=>(
    
      <div key={item?._id} className="p-3 shadow">
        <img src={item?.imgurl} alt="Book img" style={{width:'100%',height:'300px'}} />
        <div className='flex justify-center flex-col items-center mt-3'>
        <p className='text-black'>{item?.author}</p>
        <h3>{item?.title}</h3>
        <p>${item?.dprice}</p>
      </div>
      </div>
    
    ))
    
     :
        <p>Loading.....</p>
     
  
  }
      </div>
   
    <div className='flex justify-center items-center my-5 '>
<Link to={'/all-books'}>
        <button className='px-3 py-2 bg-black rounded text-white hover:border hover:border-e-black'>Explore More...</button>
  
</Link>     </div>
   </section>
   <section>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-5 px-5 ">
    <div >
      <h6 className='text-center'>FEATURED AUTHORS</h6>
      <h1 className='text-center font-bold text-2xl'>Captivates with every word</h1>
      <p className="mt-5">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fugit nobis, aut soluta libero alias in nihil beatae blanditiis magni provident iure nemo. Harum voluptates reiciendis aliquam omnis incidunt voluptatem reprehenderit.
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat sunt maxime dolore eius vero eveniet non adipisci neque officia magni tenetur libero dolores repudiandae quasi enim, excepturi laboriosam pariatur ullam.
      </p>
    </div>
    <div className="flex justify-center">
      <img
        src="https://i.pinimg.com/736x/b4/16/26/b416260548e44de45d56448a1341bcbc.jpg"
        alt="Featured Author"
        className="mt-5 md:mt-0"
        style={{ width: "300px", height: "300px" }}
      />
    </div>
  </div>
</section>

<section>
  <div className='items-center text-center mt-5'>
    <h6>TESTOMONIALS</h6>
    <h1 className='font-bold text-2xl'>See What Others Are Saying</h1>
    <img className=' rounded-full mx-auto'
     src="https://i.pinimg.com/1200x/87/ab/fa/87abfa0103a3bb7e801b7e90bc58260a.jpg" alt="" style={{width:'300px',height:'300px'}} />
    <h1>Ken Thomas</h1>
    <p className='mt-5'>"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat est animi illum exercitationem a optio. Modi nobis veritatis, quam at eos sequi ea autem vitae praesentium! Sed esse recusandae alias."</p>
  </div>
</section>

<ToastContainer theme='colored' position='top-center' autoClose={2000} />

<Footer/>
   </>
  )
}

export default Home