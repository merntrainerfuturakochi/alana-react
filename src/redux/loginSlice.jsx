import {createSlice} from '@reduxjs/toolkit'

const logedData=createSlice({
    name:"alekhProject",
    initialState:{
        loggedInfo:null
    },
    reducers:{
        addTodata:(state,action)=>{
state.loggedInfo=action.payload
        },
        logoutData:(state,action)=>{
state.loggedInfo=null
        }
    }
})

export const {addTodata,logoutData}=logedData.actions
export default logedData.reducer
