import React from 'react'
import videomp4 from '../components/action.mp4'
const Banner = () => {
  return (
    <div>
<div className='movie'>
 <video  src={videomp4} autoPlay  loop className='video1'></video>

<div >
  <button className='but1'>
    <img src="https://imgs.search.brave.com/3-5US9-I3XmD2AWJwcZDjy7n64ObZfEgCay7KSMfoA0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS12ZWN0/b3IvcGxheS1idXR0/b24taWNvbi1zeW1i/b2wtdHJhbnNwYXJl/bnQtYmFja2dyb3Vu/ZC12aWRlby1hdWRp/by1wbGF5ZXItdmVj/dG9yLWlsbHVzdHJh/dGlvbl8zNTAyMjUt/MTE4LmpwZz9zZW10/PWFpc19oeWJyaWQm/dz03NDAmcT04MA"  className='playimg'/>
  <span className='p0'>Watch </span> </button>
    
    
    <button className='but2'>+</button>
   
   </div>
  
</div> 

      
    </div>
  )
}

export default Banner
