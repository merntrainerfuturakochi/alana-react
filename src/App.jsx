import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router'
import First from './Pages/First'
import Layout from './Components/Layout'
import Second from './Pages/Second'
import { useSelector } from 'react-redux'
import Home from './Pages/Home'
import Profile from './Pages/Profile'


function App() {

  const logedData=useSelector((state)=>state.alekhProject.loggedInfo)
console.log("----------------------------------------------------------",logedData);

if(logedData){
  var token=logedData.token
}
  return (
    <BrowserRouter> 
<Routes>

<Route path='/' element={token ? <Home/> : <Second/>}></Route>
<Route path='/profile' element={token ? <Profile/> :<Second/>}/>
<Route path='/first' element={<First/>}></Route>

</Routes>
    </BrowserRouter>
  )
}

export default App
