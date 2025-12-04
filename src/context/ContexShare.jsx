import React, { createContext, useState } from 'react'

export const searchKeyContext=createContext("")
export const adminProfileUpdateStatusContext=createContext("")
export const userProfileUpdateStatusContext=createContext("")

const ContexShare = ({children}) => {
    const[searchKey,setSearchKey]=useState("")
    const [adminProfileUpdateStatus,setAdminProfileUpdateStatus]=useState("")
    const [userProfileUpdateStatus,setuserProfileUpdateStatus]=useState("")

  return (
<userProfileUpdateStatusContext.Provider value={{userProfileUpdateStatus,setuserProfileUpdateStatus}}>
  <adminProfileUpdateStatusContext.Provider value={{adminProfileUpdateStatus,setAdminProfileUpdateStatus}}>
            <searchKeyContext.Provider value={{searchKey,setSearchKey}}>
                  {
                      children
                  }
            </searchKeyContext.Provider>
  </adminProfileUpdateStatusContext.Provider>
</userProfileUpdateStatusContext.Provider>
  )
}

export default ContexShare