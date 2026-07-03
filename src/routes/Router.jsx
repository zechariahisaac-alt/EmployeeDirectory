import { Route, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Layout from '../Layout';
import Signup from '../components/Signup';
import Login from '../components/Login';
import Home from '../components/Home';
import Logout from '../components/Logout';
import Admin from '../components/Admin/Admin';
import Employee from '../components/Employee/Employee';


const Router =
    createBrowserRouter(
        createRoutesFromElements(
            <>
                <Route path='/' element={<Layout />} >
                    <Route index element={<Home />} />
                    <Route path='admin' element={<Admin />} />
                    <Route path='employee' element={<Employee />} />
                </Route>
                <Route path='signup' element={<Signup />} />
                <Route path='login' element={<Login />} />
                <Route path='logout' element={<Logout/>} />
            </>
        )
    )





export default Router;