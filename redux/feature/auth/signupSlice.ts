import { API } from "@/api/api";
import { userData } from "@/types/userdata";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const signupUser = createAsyncThunk('/api/auth/user/signup',async(userData:userData)=>{
    try {
        const data = await API('/api/auth/user/signup',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify(userData)
        })
        return data
    } catch (error) {
        throw error
    }
})

interface signupState{
    message:string|null,
    loading:boolean,
    error:string|null
}

const initialState:signupState={
    message:null,
    loading:false,
    error:null
}

export const signupSlice = createSlice({
    name:'signup',
    initialState,
    reducers:{
         clearMessage:(state)=>{
            state.loading=false;state.message=null;state.error=null
         }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(signupUser.pending,(state)=>{state.loading=true})
        .addCase(signupUser.fulfilled,(state,action)=>{state.loading=false;state.error=null;state.message=action.payload.message})
        .addCase(signupUser.rejected,(state,action)=>{state.loading=false;state.message=null;state.error=action.error.message||''})

    }
})
export const {clearMessage} = signupSlice.actions
export default signupSlice.reducer