import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import EditProfile from '../components/EditProfile'
import { faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { toast, ToastContainer } from 'react-toastify'
import { deleteUserbooksAPI, getAllUserbooksAPI, getAllUserBroughtbooksAPI, uploadBookAPI } from '../../services/allApi'
import { userProfileUpdateStatusContext } from '../../context/ContexShare'
import { serverURL } from '../../services/serverURL'

const Profile = () => {
    const [sellStatus, setSellStatus] = useState(true)
    const [bookStatus, setBookStatus] = useState(false)
    const [purchaseStatus, setPurchaseStatus] = useState(false)
    const [bookDetails, setBookDetails] = useState({
        title: '',
        author: '',
        noofpages: '', imgurl: '', price: '', dprice: '', abstract: '', publisher: '', language: '', isbn: '', category: '', uploadImages: []
    })
    const [preview, setPreview] = useState('')
    const [previewList, setPreviewList] = useState([])
    const[token,setToken]=useState('')
    const [username,setUsername]=useState('')
    const[profile,setProfile]=useState("")
    const[userbooks,setUserBooks]=useState([])
    const[userBroughtbooks,setUserBroughtBooks]=useState([])
    const[deleteStatus,setDeleteStatus]=useState("")

    console.log(bookDetails);
    const{setuserProfileUpdateStatus} = useContext(userProfileUpdateStatusContext)


    const handleUploadImage = (e) => {
        const fileArray = bookDetails.uploadImages
        // console.log(e.target.files[0]);
        fileArray.push(e.target.files[0])

        setBookDetails({ ...bookDetails, uploadImages: fileArray })
        const url = URL.createObjectURL(e.target.files[0])
        console.log(url);
        setPreview(url)

        const newArray=previewList
        newArray.push(url)
        setPreviewList(newArray)
    }

    const handleReset=()=>{
        setBookDetails({
            title: '',
            author: '',
            noofpages: '', imgurl: '', price: '', dprice: '', abstract: '', publisher: '', language: '', isbn: '', category: '', uploadImages: []

        })
        setPreview('')
        setPreviewList([])
    }
    const  handleSubmit=async()=>{
        const {title,author,noofpages,imgurl,price,dprice,abstract,publisher,language,isbn,category,uploadImages}=bookDetails
        if(!title||!author||!noofpages||!imgurl||!price||!dprice||!abstract||!publisher||!language||!isbn||!category||uploadImages.length==0){
            toast.info('please fill the form completely')

 
    }
    else{
        const reqHeader={
        Authorization : `Bearer ${token}`
        }
        const reqBody = new FormData()
        for(let key in bookDetails){
            if(key != "uploadImg"){
                reqBody.append(key,bookDetails[key])
            }else{
                bookDetails.uploadImages.forEach((item)=>{
                    reqBody.append("uploadImg",item)
                })
            }
        }
        const result = await uploadBookAPI(reqBody,reqHeader)
        console.log(result);

        if(result.status==401){
            toast.warning(result.response.data)
            handleReset()
        }else if(result.status==200){
            toast.success('Book added successfuly')
            handleReset()
        }else{
            toast.error('Something went wrong')
            handleReset()
        }
    } 
    }

const getAllUserBooks=async()=>{
    const reqHeader={
        "Authorization": `Bearer ${token}`
    }
    const result= await getAllUserbooksAPI(reqHeader)
    console.log(result);
    if(result.status==200){
        setUserBooks(result.data)
    }
}
const getAllUserBroughtBooks=async()=>{
    const reqHeader={
        "Authorization": `Bearer ${token}`
    }
    const result= await getAllUserBroughtbooksAPI(reqHeader)
    console.log(result);
    if(result.status==200){
        setUserBroughtBooks(result.data)
    }
}

const deleteBook=async(id)=>{
    const result=await deleteUserbooksAPI(id) 
    console.log(result);
    if(result.status==200){
        setDeleteStatus(result.data)
    }
}



useEffect(()=>{
    if(bookStatus==true){
        getAllUserBooks()
    }else if(purchaseStatus==true){
        getAllUserBroughtBooks()
    }else{
        console.log('something went wrong');
    }
},[bookStatus,purchaseStatus,deleteStatus])

    useEffect(()=>{
        if(sessionStorage.getItem("token")){
            const token = sessionStorage.getItem("token")
            setToken(token)
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setUsername(user.username)
            setProfile(user.profile)
         
            // setUserDetails({ username: user.username, password: user.password, cPassword: user.password, bio: user.bio })
            // setExistingImg(user.profile)
        }
    },[])

    return (
        <>
            <Header />
            <div style={{ height: '200px' }} className='bg-black'></div>
            <div style={{ width: '230px', height: '230px', borderRadius: '50%', marginLeft: '70px', marginTop: '-130px' }} className='bg-white p-3'>
                <img style={{ borderRadius: '50%' }} src={profile===""? "https://img.freepik.com/premium-vector/woman-profile-cartoon_18591-58477.jpg":profile?.startsWith('https://lh3.googleusercontent.com/')?profile:`${serverURL}/upload/${profile}`} alt="profile" />
            </div>
            <div className='flex px-20 mt-5 justify-between'>
                <p className='flex justify-center items-center'>
                    <span className='text-3xl'>{username}</span><FontAwesomeIcon icon={faCircleCheck} className='text-blue-500' /></p>
                <EditProfile />
            </div>
            <p className='md:px-20 px-5 my-5  text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos quis doloribus rem, repellat exercitationem incidunt? Velit quo consequuntur iure nisi laboriosam magnam nesciunt suscipit. Vel nam quibusdam odio doloribus quam?
                Quae harum nemo tempore nihil sed voluptatibus dolorem at dolores porro quasi quo quis, tenetur dicta provident, amet corrupti eos voluptate non exercitationem aspernatur architecto deserunt. Porro nostrum obcaecati voluptatem?</p>

            {/* tab */}
            <div className='md:px-40'>
                <div className='flex justify-center items-center my-5'>
                    <p onClick={() => { setSellStatus(true); setBookStatus(false); setPurchaseStatus(false) }} className={sellStatus ? 'p-4 text-blue-800  border-t border-r border-gray-200 rounded cursor-pointer' : bookStatus ? 'p-4 text-black border-b border-gray-200' : 'p-4 text-black border-b border-gray-200'}>Sell Book</p>

                    <p onClick={() => { setSellStatus(false); setBookStatus(true); setPurchaseStatus(false) }} className={sellStatus ? 'p-4 text-black border-b border-gray-200' : bookStatus ? 'p-4 text-blue-800  border-t border-r border-gray-200 rounded cursor-pointer' : 'p-4 text-black border-b border-gray-200'}>Sold History</p>


                    <p onClick={() => { setSellStatus(false); setBookStatus(false); setPurchaseStatus(true) }} className={sellStatus ? 'p-4 text-black border-b border-gray-200' : bookStatus ? 'p-4 text-black border-b border-gray-200' : 'p-4 text-blue-800  border-t border-r border-gray-200 rounded cursor-pointer'}>purchase History</p>


                </div>


                {/* contents */}

                {sellStatus &&
                    <div className='bg-gray-200 p-10 mt-20  '>
                        <h1 className='text-center text-3xl font-medium'>Book Details</h1>
                        <div className='md:grid grid-cols-2 mt-5 w-full'>
                            <div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} placeholder='title' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <input onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" value={bookDetails.author}  placeholder='Author' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                <input onChange={(e) => setBookDetails({ ...bookDetails, noofpages: e.target.value })} type="text" value={bookDetails.noofpages}  placeholder='noofpage' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.imgurl}  onChange={(e) => setBookDetails({ ...bookDetails, imgurl: e.target.value })} placeholder='imge url' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.price}  onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} placeholder='Price' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.dprice}  onChange={(e) => setBookDetails({ ...bookDetails, dprice: e.target.value })} placeholder='Discount Price' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <textarea rows={5} type="text" value={bookDetails.abstract}  onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} placeholder='Abstract' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                            </div>
                            <div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.publisher}  onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} placeholder='Publisher' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.language}  onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} placeholder='Language' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.isbn}  onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} placeholder='ISBN' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 ms-2'>
                                    <input type="text" value={bookDetails.category}  onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} placeholder='category' className='p-2 bg-white rounded placeholder-gray-300 w-full' />
                                </div>
                                <div className='mb-3 flex justify-center w-full mt-10'>
                                    {/* preview uploaded img */}
                                    {!preview ? <label htmlFor="imgFile">
                                        <input onChange={(e) => handleUploadImage(e)} id='imgFile' type="file"   style={{ display: 'none' }} />
                                        <img src="https://png.pngtree.com/element_our/20190601/ourmid/pngtree-cloud-upload-free-button-png-image-image_1338275.jpg" alt="" style={{ width: '200px', height: '200px' }} />
                                    </label>
                                        :
                                        <img src={preview} alt="" style={{ width: '200px', height: '200px' }} />}
                                </div>

                                {preview && <div className='flex justify-center items-center'>
                                    {previewList?.map((item)=>(<img                
                        src={item}
                                        alt="no image" className='me-1' style={{ width: '70px', height: '70px' }} />))}

                                    <label htmlFor="imgFile">
                                        <input onChange={(e) => handleUploadImage(e)} id='imgFile'
                                            type="file" style={{ display: 'none' }} />
                                        <FontAwesomeIcon icon={faSquarePlus} className='fa-2x shadow 
                                         ms-3' />


                                    </label>

                                </div>}

                            </div>
                        </div>
                        <div className='flex justify-end'>
                            <button onClick={handleReset} 
                            className='bg-amber-500 rounded p-3
                             text-black hover:bg-white hover:border
                              hover:border-amber-500 hover:text-amber-500'>Reset
                              </button>
                            <button  onClick={handleSubmit}
                            className='ms-3 bg-green-500 rounded p-3
                             text-black hover:bg-white hover:border
                              hover:border-green-500 hover:text-green-500'>Submit
                              </button>
                        </div>
                    </div>
                }
                {bookStatus &&
                    <div className='p-10 my-20 shadow rounded'>


                      {userbooks?.length>0 ?
                      userbooks?.map((item)=>(
                        <div className='bg-gray-200 p-4 rounded'>
                        <div className='md:grid grid-cols-[3fr_1fr]'>
                            <div>
                                <h1 className='text-2xl'>{item.title}</h1>
                                <h1>{item?.author}</h1>
                                <h3 className='text-blue-600'>$ {item?.dprice}</h3>
                                <p>{item?.abstract}</p>

                                <div className='flex mt-5'>

                                 {item?.status=="pending" ? <img src="https://cdn.create.vista.com/api/media/small/43546685/stock-photo-pending-rubber-stamp" alt="" style={{ width: '70px', height: '70px' }} />
                                 :item?.status=="approved"?
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDf07xmcclZ9zPzPGge6D3mErkD2Gk3jMjbw&s" alt="" style={{ width: '70px', height: '70px' }} />
:
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRglrXRJKf4NkoTVokEi2USm6Sv0Mm-dhNl9Q&s" alt="" style={{ width: '70px', height: '70px' }} />}

                                </div>
                            </div>

                            <div >
                                <img src={item?.imgurl} alt="" style={{ height: '300px' }} className='w-full' />
                                <div className='flex justify-end mt-4 '>
                                    <button onClick={()=>deleteBook(item?. _id)} className='p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600'>Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>
                      ))
                      
                      :

                        <div className='flex justify-center items-center flex-col'>
                            <img src="https://cdn.pixabay.com/animation/2022/12/05/05/08/05-08-32- 681_512.gif"
                             alt=""
                             style={{ width: '200px', height: '200px' }} />
                            <p className=' text-red-600 text-2xl'>No Books Added yet</p>
                        </div>}

                    </div>}
                    
                {purchaseStatus &&
                    <div className='p-10 my-20 shadow rounded'>

                     {userBroughtbooks?.length>0 ?
                     userBroughtbooks?.map((item)=>(
                        <div className='bg-gray-200 p-4 rounded'>
                        <div className='md:grid grid-cols-[3fr_1fr]'>
                            <div>
                                <h1 className='text-2xl'>{item?.title}</h1>
                                <h1>{item?.author}</h1>
                                <h3 className='text-blue-600'>$ {item?.dprice}</h3>
                                <p>{item?.abstract}</p>

                                <div className='flex mt-5'>
                                    { item?.status=="pending"?
                                        <img src="https://cdn.create.vista.com/api/media/small/43546685/stock-photo-pending-rubber-stamp" alt="" style={{ width: '70px', height: '70px' }} />
                                        :item?.status=="approved"?
                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDf07xmcclZ9zPzPGge6D3mErkD2Gk3jMjbw&s" alt="" style={{ width: '70px', height: '70px' }} />
                                    :

                                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRglrXRJKf4NkoTVokEi2USm6Sv0Mm-dhNl9Q&s" alt="" style={{ width: '70px', height: '70px' }} />}

                                </div>
                            </div>

                            <div >
                                <img src="https://i.pinimg.com/736x/d4/bf/49/d4bf49a51d944d01d40a1c8d5432da39.jpg" alt="" style={{ height: '300px' }} className='w-full' />
                                {/* <div className='flex justify-end mt-4 '>
                                    <button className='p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600'>Delete</button>
                                </div> */}
                            </div>
                        </div>
                    </div>
                     ))
                       
:
                        <div className='flex justify-center items-center flex-col'>
                            <img src="https://cdn.pixabay.com/animation/2022/12/05/05/08/05-08-32-681_512.gif" alt="" style={{ width: '200px', height: '200px' }} />
                            <p className=' text-red-600 text-2xl'>No Books Added yet</p>
                        </div>}

                    </div>}
            </div>

            <ToastContainer theme='colored' position='top-center' autoClose={2000} />

            <Footer />
        </>
    )
}

export default Profile
