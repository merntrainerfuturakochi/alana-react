import React, { useState } from 'react'
import { loginData } from '../Api'
import { useDispatch } from 'react-redux'

function Second() {

  const dispatch=useDispatch()

  const [data,setData]=useState({
    email:"",
    password:""
  })

  const [message,setMessage]=useState('')

  function handleChange(event){
const {name,value}=event.target
setData({...data,[name]:value})
  }

  function display(){
    loginData(data,dispatch).then((data)=>{
setMessage(data)
    }).catch((err)=>{
setMessage(err)
    })
  }

  return (
    <div>
      <h1>{message}</h1>
 <input type="text" placeholder='email' name='email' onChange={handleChange}/>
 <input type="text" placeholder='password' name='password' onChange={handleChange}/>
 <button onClick={display}>Login</button>
    </div>
  )
}

export default Second