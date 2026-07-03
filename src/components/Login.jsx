import { useState } from "react";
import axios from 'axios'
import { Mail, Phone } from 'lucide-react'
import { logIn } from "../redux/isLoggedIn";
import { useDispatch } from 'react-redux'
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

export default function Login() {

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [data, setData] = useState({
    email: "",
    password: "",
  });
const[loading,setLoading] = useState(false)

  // input the data from the form
  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  //handle login 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const response = await axios.post(`http://localhost:3000/login`, data, {

        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      const Userdata = await response.data;
      console.log(Userdata.Data.role);
      
      dispatch(
        logIn(
          Userdata
        )
      )
     
      
      
      const message = Userdata.message
      if(Userdata) toast.success(message)

      if(Userdata.Data.role === 'user'){
      setTimeout(() => {
        navigate('/employee')
        setLoading(false)
      }, 400);
      }
      else{
        setTimeout(() => {
        navigate('/admin')
        setLoading(false)
      }, 400);
      }


    } catch (error) {
      toast.error(error.response?.data ||
        "Something went wrong");
    } 

  };

  return (
    <>
     {loading &&
        <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
          <div className="flex flex-col items-center gap-4">
            <div className="w-14 h-14 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>

            <h2 className="text-xl font-semibold text-gray-800">
              Loading...
            </h2>
          </div>
        </div>}
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Login to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            name="email"
            placeholder="Email address"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600  text-white py-3 rounded-lg font-semibold transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </a>
        </p>
        <div
          className="flex flex-col justify-center 
          w-full gap-2 pt-5">

          <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-300"></div>

          <span className="text-gray-500 text-sm">
            or continue with
          </span>

          <div className="flex-1 h-px bg-gray-300"></div>
        </div>


          <div
            className="bg-slate-950 flex gap-4 rounded-md mb-10 px-2 font-bold
            pl-4 text-amber-50 w-full p-2 hover:scale-[99%]
             hover:cursor-pointer transistion 0.4s">
            <Mail
              className="" />
            <p
              className="ml-20"> Other Account</p>
          </div>

          
        </div>
      </div>
    </div>
    </>
  );
}