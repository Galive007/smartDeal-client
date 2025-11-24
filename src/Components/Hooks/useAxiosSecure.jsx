import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const axiosInstance=axios.create({
    baseURL:'http://localhost:3000'
})
const useAxiosSecure=()=>{
    const {user,signoutUser}=useAuth()
    const navigate=useNavigate()
    useEffect(()=>{
        // request interceptor
        const requestInterceptor=axiosInstance.interceptors.request.use((config)=>{
        config.headers.authorization=`Bearer ${user.accessToken}`
        return config
    })
    // response interceptor
    axiosInstance.interceptors.response.use(res=>{
        return res
    },err=>{
        const status=err.status
        if(status===401||status===403){
            console.log('logout the user for bad request');
            signoutUser()
            .then(()=>{
                // navigate user to the login page
                navigate('/register')
            })
        }
    })

    return ()=>{
        axiosInstance.interceptors.request.eject(requestInterceptor)
    }
    },[user,signoutUser,navigate])
    return axiosInstance
}

export default useAxiosSecure