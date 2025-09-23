import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo2.png'
import { login, signUp } from '../../firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login = () => {

  // State Variables
  const [signState, setSignState] = useState("Demo Sign In")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const userAuth = async(event) => {
    event.preventDefault() //Prevents form’s default reload
    setLoading(true)

    if (signState === "Demo Sign In") {
      await login(email, password)
    } else {
      await signUp(name, email, password)
    }
    setLoading(false)
  }

  return (
    loading ? <div className="login-spinner">
      <img src={netflix_spinner} alt="" />
    </div> :
    <div className='login'>
      <img src={logo} className='login-logo' alt="" />
      <div className='login-form'>
        <h1>{signState}</h1>
        <form>
          {signState === "Demo Sign Up" ? 
          <input value={name} onChange={(e) => {setName(e.target.value)}} type="text" placeholder='Your Name'/> : <></>}
          <input value={email} onChange={(e) => {setEmail(e.target.value)}} type="email" placeholder='Email'/>
          <input value={password} onChange={(e) => {setPassword(e.target.value)}} type="password" placeholder='Password'/>
          <button onClick={userAuth} type='submit'>{signState}</button>
          <div className='form-help'>
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>

        <div className="form-switch">
          {signState == "Sign In" ? <p>New to Netflix? <span onClick={() => {setSignState("Sign Up")}}>Sign Up Now</span></p> : <p>Already have account? <span onClick={() => {setSignState("Sign In")}}>Sign In Now</span></p>}
        </div>
      </div>
    </div>
  )
}

export default Login

//In short:
//This Login component is a combined Sign In / Sign Up page. It uses state to toggle between the two modes, shows different inputs accordingly, and connects to Firebase authentication. It also has a loading spinner for better user experience.