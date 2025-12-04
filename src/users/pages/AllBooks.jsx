import React, { useContext, useEffect } from 'react'
import Header from '../../users/components/Header'
import Footer from '../../components/Footer'
import { allBookAPI } from '../../services/allApi'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { searchKeyContext } from '../../context/ContexShare'

const AllBooks = () => {
   const [token, setToken] = useState("")
   const [allBooks, setAllBooks] = useState([])
   const[tempAllBooks,setTempAllBooks] = useState([])
   const {searchKey,setSearchKey}= useContext(searchKeyContext)

   console.log(searchKey);

   const getAllBooks = async (searchKey,tok) => {
      const reqHeader = {
         "Authorization": `Bearer ${tok}`
      }
      console.log(reqHeader);

      const result = await allBookAPI(searchKey,reqHeader)

      if (result.status == 200) {
         setAllBooks(result.data)
         setTempAllBooks(result.data);
      }
   };
   console.log(allBooks);

   const filter =(data)=>{
      if(data=="no-filter"){
         setAllBooks(tempAllBooks)
      }else{
         setAllBooks(tempAllBooks.filter((item)=>item.category.toLowerCase()==data.toLowerCase()))
      }
   }

   useEffect(() => {
      if (sessionStorage.getItem("token")) {
         const token1 = sessionStorage.getItem("token")
         setToken(token1)
         getAllBooks(searchKey,token1)
      }
   },[searchKey])

   return (
      <>
         <Header />
         {token &&
            <div className='mb-5'>
               <div className='flex justify-center items-center flex-col   '>
                  <h3 className='mt-3 text-3xl font-medium '>Collection</h3>
                  <div className='flex my-8 w-full justify-center'>
                     <input 
                     value={searchKey}
                     onChange={e=>setSearchKey(e.target.value)}
                     type="text" 
                     placeholder='search By title' className='border border-gray-200 placeholder-gray-300 p-2 w-1/4' />
                     {/* <button className='bg-blue-400 text-white py-2 px-3 shadow hover:border-blue-700 hover:text-blue-700 hover:bg-white'>Search...</button> */}
                  </div>

               </div>

               {/* {filter} */}

               <div >
                  <div className='md:grid grid-col-[1fr_4fr] md:py-10 md:px-10 p-5 '>
                     <div className='md:flex justify-center md:gap-10  '>

                        <div>
                           <h1 className='text-2xl font-medium'>Filters</h1>
                           <div onClick={()=>filter("Fiction")} className='mt-3'>
                              <input type="radio" id='Fiction' name='filter' />
                              <label htmlFor="Fiction" className='ms-3'>Literary Fiction</label>

                           </div>
                           <div  className='mt-3' onClick={()=>filter("Novel")}>
                              <input type="radio" id='Novel' name='filter' />
                              <label htmlFor="Novel" className='ms-3'>Novel</label>

                           </div>
                           <div  className='mt-3'onClick={()=>filter("Romance")}>
                              <input type="radio" id='Romance' name='filter' />
                              <label htmlFor="Romance" className='ms-3'>Romance</label>

                           </div>
                           <div onClick={()=>filter("Mystery")} className='mt-3'>
                              <input type="radio" id='Mystery' name='filter' />
                              <label htmlFor="Mystry" className='ms-3'>Mystery/Thriller</label>

                           </div>
                           <div onClick={()=>filter("Horror")} className='mt-3'>
                              <input type="radio" id='Horror' name='filter' />
                              <label htmlFor="Horror" className='ms-3'>Horror</label>

                           </div>
                           <div onClick={()=>filter("Biography")} className='mt-3'>
                              <input type="radio" id='Biography' name='filter' />
                              <label htmlFor="Biography" className='ms-3'>Auto/Biography</label>

                           </div>
                           <div onClick={()=>filter("self Help")} className='mt-3'>
                              <input type="radio" id='self Help' name='filter' />
                              <label htmlFor="selfHelp" className='ms-3'>Self Help</label>

                           </div>
                           <div onClick={()=>filter("Politics")} className='mt-3'>
                              <input type="radio" id='Politics' name='filter' />
                              <label htmlFor="Politics" className='ms-3'>Politics</label>

                           </div>

                           <div onClick={()=>filter("no-filter")} className='mt-3'>
                              <input type="radio" id='no-filter' name='filter' />
                              <label htmlFor="no-filter" className='ms-3'>No Filter</label>

                           </div>
                        </div>
                        <div className='md:grid grid-cols-4 w-full '>

                        {allBooks?.length > 0 ?(
                           allBooks?.map((item) => (
                                 <div key={item?._id} hidden={item?.status=="pending"||item?.status=="sold"} className="p-3 w-50 ms-10 shadow ">
                                    <img src={item?.imgurl} alt="Book img" style={{ width: '100%', height: '300px' }} />
                                    <div className='flex justify-center flex-col items-center mt-3'>
                                       <p className='text-black'>{item?.author}</p>
                                       <h3>{item?.title}</h3>
   
                                       {/* button */}
                                      <Link to={`/view-book/${item._id}`}> <button className='w-full mt-3 px-3 py-2 bg-blue-900 text-white hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white cursor-pointer rounded'>View Details</button></Link>
   
                                    </div>
   
   
                                 </div>
                         
                           ))

                        ): (
                              <p>No books...</p>
                           )}

</div>
                     </div>

                  </div>

               </div>
            </div>}

         {/* not logged in */}
         {!token &&
            <div className='grid grid-cols-3'>
               <div></div>

               <div className='flex justify-center items-center flex-col w-full'>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC91yZl8x4r1eaefiX-JM3JbyOiEGFIa8FIg&s" alt="" />
                  <p className='mt-3 text-2xl'>please{" "}
                     <Link to={'/'} className='text-red-500 underline'>Login</Link>{" "}
                     to Explore more</p>
               </div>
               <div></div>
            </div>}


         <Footer />
      </>
   )
}

export default AllBooks