import { commonApi } from "./commonApi"
import { serverURL } from "./serverURL"

// register
export const registerAPI = async (reqBody) => {
    return await commonApi(`POST`, `${serverURL}/register`, reqBody)
}
// login api
export const loginAPI = async (reqBody) => {
    return await commonApi(`POST`, `${serverURL}/login`, reqBody)
}

// google login 
export const googleLoginAPI = async (reqBody) => {
    return await commonApi(`POST`, `${serverURL}/google-login`, reqBody)
}

// get home books

export const homeBookAPI = async () => {
    return await commonApi(`GET`, `${serverURL}/all-home-book`)
}



// ------user-------

// upload a book 
export const uploadBookAPI = async (reqBody, reqHeader) => {
    return await commonApi(`POST`, `${serverURL}/add-book`, reqBody, reqHeader)
}

// get all books

export const allBookAPI = async (searchKey, reqHeader) => {
    return await commonApi(`GET`, `${serverURL}/all-book?search=${searchKey}`, "", reqHeader)
}

// get a book

// get a view  book
export const viewBookAPI = async (id) => {
    return await commonApi(`GET`, `${serverURL}/view-book/${id}`)
}

// api to update user profile
export const updateUserProfileAPI= async (reqBody,reqHeader) => {
    return await commonApi(`PUT`, `${serverURL}/user-profile-update`,reqBody, reqHeader)
}

// api to get all user books
export const getAllUserbooksAPI= async (reqHeader) => {
    return await commonApi(`GET`, `${serverURL}/user-books`,"", reqHeader)
}
// api to get all user  brought books
export const getAllUserBroughtbooksAPI= async (reqHeader) => {
    return await commonApi(`GET`, `${serverURL}/user-brought-books`,"", reqHeader)
}

// api to delete  user  books
export const deleteUserbooksAPI= async (id) => {
    return await commonApi(`DELETE`, `${serverURL}/delete-user-books/${id}`)
}

// api to delete  user  books
export const makePaymentAPI= async (reqBody,reqHeader) => {
    return await commonApi(`PUT`, `${serverURL}/make-payment`,reqBody,reqHeader)
}

// -----------Admin------------
export const allBookAdminAPI = async (reqHeader) => {
    return await commonApi(`GET`, `${serverURL}/admin-all-books`, "", reqHeader)
}

// api to approve books
export const approveBookAPI = async (reqBody,reqHeader) => {
    return await commonApi(`PUT`, `${serverURL}/approve-books`, reqBody, reqHeader)
}

// api to get all users
export const getAllUsersAPI= async (reqHeader) => {
    return await commonApi(`GET`, `${serverURL}/all-users`, "", reqHeader)
}
// api to update admin profile
export const updateProfileAPI= async (reqBody,reqHeader) => {
    return await commonApi(`PUT`, `${serverURL}/profile-update`,reqBody, reqHeader)
}
