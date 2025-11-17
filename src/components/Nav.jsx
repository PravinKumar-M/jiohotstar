import React from 'react'
import {Link} from "react-router-dom"
import './nav.css'
const Nav = () => {
  return (
    <>
      <nav className='navbar'>
        <div><img src="https://img.hotstar.com/image/upload/v1737554969/web-assets/prod/images/rebrand/logo.png" className='logo'/><button className='up'>Upgrade </button></div>
        <div><Link to="/home">Home</Link></div>
             <div><Link to="/search">Search</Link></div>
               <div> <Link to="/tv">Tv</Link></div>
                  <div> <Link to="/movies">Movies</Link></div>
                    <div>     <Link to="/sports">Sports</Link></div>
                       <div><Link to="/sparks">Sparks</Link></div>
                          <div> <Link to="/categories">Categories</Link></div>
                            <div> <Link to="/myspace">Myspace</Link></div>

      </nav>
    </>
  )
}

export default Nav
