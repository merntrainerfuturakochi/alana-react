import React, { useEffect, useState } from 'react'
import { getProfile } from '../Api'
import { useSelector } from 'react-redux';

function Profile() {

  const [state,setState]=useState()

    const logedData=useSelector((state)=>state.alekhProject.loggedInfo)

    console.log("////////////////////",logedData?.userId);
    let Id=logedData?.userId

  useEffect(()=>{
getProfile(Id).then((data)=>{
  console.log("**********************",data);
  setState(data)
})
  },[])

  return (
    <div>
        <h1>Welcome profile page</h1>
        <h3>Name : {state?.name}</h3>
        <h3>email : {state?.email}</h3>
        <h3>mobile : {state?.mobile}</h3>
        <h3>address : {state?.address}</h3>
    </div>
  )
}

export default Profile