import React from 'react'
import { useDispatch } from 'react-redux'
import { logoutData } from '../redux/loginSlice'
import { Link } from 'react-router'

function Home() {
    const dispatch=useDispatch()

    function logout(){
dispatch(logoutData())
    }

  return (
    <div>
        <h1>Welcome home page</h1>
        <button onClick={logout}>Logout</button>
        <Link to={'/profile'}><button>Profile</button></Link>
    </div>
  )
}

export default Home