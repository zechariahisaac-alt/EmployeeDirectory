import { configureStore } from "@reduxjs/toolkit";
import isLoggedInreducer from '../isLoggedIn'

const store = configureStore({
    reducer:{

        isLoggedIn:isLoggedInreducer
    }
})

export default store; 