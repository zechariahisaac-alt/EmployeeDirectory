import { useState } from 'react'
import {
    User, Search, ShoppingCart, Home, Info, LockKeyhole, Wrench,
    QuoteIcon, CircleQuestionMark, CircleUserIcon,
    Edit, ArrowLeft
} from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Nav() {
    const navigate = useNavigate()
    const [search, setSearch] = useState(false)
    const [openProfile, setopenProfile] = useState(false)
    const [loading, setLoading] = useState(false)

    const user = useSelector((state) =>
        state.isLoggedIn.user?.user
    )
    const isLoggedIn = useSelector((state) =>
        state.isLoggedIn.isLoggedIn
    )
    
    const name = user?.name
    const profilePicture = user?.profilepic


    // console.log(name,profilePicture);

    const handleProfile = () => {
        setLoading(true)
        setopenProfile(false)
        setTimeout(() => {
            setLoading(false)
            navigate('/profile')
        }, 400);
    }



    const profileData = [
        { name: 'Address', link: '/profile', icon: <Home /> },
        { name: 'Setting', link: '/setting', icon: <Wrench /> },
        { name: 'Details', link: '/details', icon: <Info /> },
        { name: 'Security', link: '/security', icon: <LockKeyhole /> },
        { name: 'Logout', link: '/logout', icon: <ArrowLeft /> },
    ];

    return (
        <>
            {loading && <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-14 h-14 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>

                    <h2 className="text-xl font-semibold text-slate-800">
                        Loading...
                    </h2>

                </div>
            </div>}


            <div
                className='flex bg w-full bg-slate-950 justify-between text-white'  >
                <div
                    className='flex gap-7 py-4 px-8'>
                    <Link
                        to='/'
                        onClick={() => setopenProfile(false)}>
                        <div>

                            Logo
                        </div>

                    </Link>
                    <NavLink
                        to='/collections'
                        onClick={() => setopenProfile(false)}
                        className={({ isActive }) => isActive ? 'border-b-2 border-gray-800' : ''}>
                        <div>
                            ASSIGNMENTS
                        </div>
                    </NavLink>

                    <NavLink
                        to='/newarrival'
                        onClick={() => setopenProfile(false)}
                        className={({ isActive }) => isActive ? 'border-b-2 border-gray-800' : ''}>
                        <div>
                            TASKS
                        </div>
                    </NavLink>

                </div>



                <div
                    className='text-black gap-7 py-4 px-8 flex'>
                    <div>
                        {search && (
                            <div
                                className='relative'>
                                <input type="text" placeholder='Search...'
                                    className='outline-none border-b-2' />
                            </div>
                        )}

                    </div>


                    <div>
                        <User
                            onClick={() => setopenProfile((prev) => !prev)}
                            className="hover:cursor-pointer text-white relative hover:border-b-2"
                        />

                        {openProfile &&
                            (isLoggedIn ? (
                                <div className="w-40 absolute z-20 top-15 right-4 bg-slate-950">
                                    <div className="flex flex-col px-4 py-7 text-white border-2 items-center">
                                        {profilePicture ? (
                                            <img
                                                src={profilePicture}
                                                alt="Profile"
                                                className="w-15 h-10"
                                            />
                                        ) : (
                                            <CircleUserIcon className="text-white my-1 size-10" />
                                        )}

                                        <p className="text-indigo-300 mb-4">
                                            Welcome {name || "User"}!!
                                        </p>

                                        <p
                                            onClick={handleProfile}
                                            className="flex gap-2 hover:text-gray-300 hover:cursor-pointer"
                                        >
                                            <Edit className="size-4 mt-1.5" />
                                            Edit
                                        </p>
                                    </div>

                                    {profileData.map((item) => (
                                        <Link
                                            key={item.name}
                                            to={item.link}
                                            onClick={() => {
                                                setopenProfile(false);
                                                setLoading(true);

                                                setTimeout(() => {
                                                    setLoading(false);
                                                }, 400);
                                            }}
                                            className="flex hover:bg-gray-500 text-white py-3 gap-3 border px-4"
                                        >
                                            {item.icon}
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div className="absolute bg-slate-950 flex top-12 right-4 flex-col text-amber-50 z-30">
                                    <Link to="/signup" onClick={() => setopenProfile(false)}>
                                        <button className="w-full border-2 px-4 py-1 hover:bg-gray-600">
                                            Sign Up
                                        </button>
                                    </Link>

                                    <div className="flex border-2 gap-2 hover:bg-gray-600 px-4 py-1">
                                        <CircleQuestionMark />
                                        Help
                                    </div>
                                </div>
                            ))}
                    </div>


                </div>

            </div>
            <div className='w-full bg-slate-900/50 h-px '></div>
        </>
    )
}

export default Nav