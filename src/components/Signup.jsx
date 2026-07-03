import { useState } from "react";
import { Mail, Phone } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';


export default function Signup() {


  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

 


  const handleSubmit = async (e) => {
    e.preventDefault();
setLoading(true)
    try {
      const response = await axios
        .post(`http://localhost:3000/signup`
          , data
          , {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,

          });

      const userData = await response

      console.log(userData);
      const message = userData.data.message

      
      if (userData) toast.success(message)
      setTimeout(() => {
        

        navigate('/login')

        setLoading(false)
      }, 800);

    } catch (error) {
      toast.error(error.response?.data?.message ||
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
          Create Account
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Sign up to get started
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Username"
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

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
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Sign Up
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-300"></div>

          <span className="text-gray-500 text-sm">
            or continue with
          </span>

          <div className="flex-1 h-px bg-gray-300"></div>
        </div>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
        <div
          className="flex flex-col justify-center 
          w-full gap-2 pt-5">


          <div
            className="bg-slate-950 flex gap-4 rounded-md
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