import { createSlice } from "@reduxjs/toolkit";


const isLoggedInSlice = createSlice(
     {
        name:'isLoggedIn',
        initialState:{
                isLoggedIn:false,
                user:null
        },

        reducers:{
            logIn:(state,action) => {
                state.isLoggedIn = true,
                state.user = action.payload
            },
            logOut:(state) => {
                state.isLoggedIn = false,
                state.user = null
            }

        } 
        
})

export const {logIn,logOut} = isLoggedInSlice.actions;
export default isLoggedInSlice.reducer;