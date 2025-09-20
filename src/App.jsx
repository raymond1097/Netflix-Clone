import React, { useEffect } from 'react' //React Hook

// Custom Pages
import Home from './pages/Home/Home.jsx'
import Login from './pages/Login/Login.jsx'
import Player from './pages/Player/Player.jsx'

//tools from react-router-dom for navigation/routing
import { Routes, Route, useNavigate } from 'react-router-dom'

//Firebase Auth function
import { onAuthStateChanged } from 'firebase/auth' //listens to user login/logout events
import { auth } from './firebase.js' // is your Firebase authentication instance

//used for showing notifications
import { ToastContainer, toast } from 'react-toastify';

const App = () => {

  const navigate = useNavigate()

  //Runs once when the component mounts
  useEffect(() => {
    onAuthStateChanged(auth, async (user) => { //listens for login/logout
      if (user) {
        console.log("Logged In")
        navigate('/')
      } else {
        console.log("Logged Out")
        navigate('/login')
      }
    })
  }, [])

  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home />}/> 
        <Route path='/login' element={<Login />}/>
        <Route path='/player/:id' element={<Player />}/>
      </Routes>
    </div>
  )
}

export default App