import React from 'react'
import {create} from 'zustand'
const Usestore = create((set) => ({
  name:"",
  pass:"",
  theme: "light",
  isloggedin:false,
setName:(name)=>set({name}),
setPass:(pass)=>set({pass}),
toggletheme:()=>set((state)=>({
    theme:state.theme=== "light"?"dark":"light"
})),
onlogin:(name,pass)=>set({name,pass,isloggedin:true}),
logout:()=>set({name:"",pass:"",isloggedin:false})
}
)
)


export default Usestore
