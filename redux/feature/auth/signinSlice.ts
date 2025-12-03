import { API } from "@/api/api";
import { userData } from "@/types/userdata";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const signinUser = createAsyncThunk('/api/auth/user/signin',async(userData:userData)=>{
    try {
        const data = await API('/api/auth/user/signin',{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify(userData),
            credentials:'include'
        })
        
        localStorage.setItem('token',data.accessToken)
        return data
    } catch (error) {
        throw error
    }
})

interface signinState{
    message:string|null,
    loading:boolean,
    error:string|null
}

const initialState:signinState={
    message:null,
    loading:false,
    error:null
}

export const signinSlice = createSlice({
    name:'signup',
    initialState,
    reducers:{
         clearMessage:(state)=>{
            state.loading=false;state.message=null;state.error=null
         }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(signinUser.pending,(state)=>{state.loading=true})
        .addCase(signinUser.fulfilled,(state,action)=>{state.loading=false;state.error=null;state.message=action.payload.message})
        .addCase(signinUser.rejected,(state,action)=>{state.loading=false;state.message=null;state.error=action.error.message||''})

    }
})
export const {clearMessage} = signinSlice.actions
export default signinSlice.reducer