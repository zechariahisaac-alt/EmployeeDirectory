import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logOut } from '../redux/isLoggedIn';
import axios from 'axios';


function Logout() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const isLoggedIn = useSelector(
        (state) => state.isLoggedIn
    )
    const logout = async () => {

    const logoutMessage = await axios.post(`${import.meta.env.VITE_API_URL}/logout`,{},
            {
                
                    headers: {
                        "Content-Type": "application/json",
                    },
                    withCredentials: true,

            }
        )
console.log(logoutMessage);
    }
    
    logout()
    
    dispatch(
        logOut()
    )

    

    setTimeout(() => {
        navigate('/')
    }, 800);
    {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-14 h-14 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>

                    <h2 className="text-xl font-semibold text-gray-800">
                       Logging Out...
                    </h2>

                    <p className="text-gray-500">
                        Please wait while we prepare everything for you.
                    </p>
                </div>
            </div>
        );
    }
}

export default Logout;