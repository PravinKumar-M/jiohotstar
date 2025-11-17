import React from 'react'
import Usestore from './Usestore'
import {useNavigate} from 'react-router-dom'

const Profile = () => {
    const {name}=Usestore();
    const navigate=useNavigate();
    const logout =()=>{
navigate("/")
} 
 return (
    <div>
      <div>
       <h1>My Profile</h1>
       <h2>hello,{name}</h2>
       <button onClick={logout}>Logout</button>
       </div>
    </div>
  )
}

export default Profile
