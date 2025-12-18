import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router'
import { signupData } from '../Api'
function First() {
  const [data,setData]=useState({
    name:String,
    email:String,
    mobile:Number,
    address:String,
    password:String
  })

  const navigate=useNavigate()

  function handleChange(e){
    const {name,value}=e.target
    setData({...data,[name]:value})
  }

  async function display(){
 signupData(data).then((data)=>{
console.log("final answe *****************",data);
navigate('/')
 }).catch((err)=>{

 })

   
  }

  return (
   <>
   <input type="text" name="name" placeholder='name' onChange={handleChange}/>
   <input type="text" name="email" placeholder='email' onChange={handleChange}/>
   <input type="number" name="mobile" placeholder='mobile' onChange={handleChange}/>
   <input type="text" name="address" placeholder='address' onChange={handleChange}/>
   <input type="password" name="password" placeholder='password' onChange={handleChange}/>
   <button onClick={display}>Submit</button>
   </>
  )
}

export default First