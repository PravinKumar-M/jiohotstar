import React from 'react' 
import {useNavigate} from "react-router-dom"
import Usestore from './Usestore'
const Login = () => {
const navigate =useNavigate();
 const {name,setName}=Usestore();
 const {pass,setPass}=Usestore();
 const onlogin = (e)=>{
  e.preventDefault();
navigate('/home');
 } 
  return (
    <div className='login'>
      <h1>Login</h1>
      <div>
    <input type="text"
    value={name}
    onChange={(e)=>setName(e.target.value)}
    placeholder='Username'
    />  </div>
    <input type="password"
    value={pass}
    onChange={(e)=>setPass(e.target.value)}
    placeholder='Password'
    />
    <div style={{padding:'20px'}}><button onClick={onlogin}>Login</button></div>
    </div>
  )
}

export default Login
