import './App.css'
import {Routes,Route} from "react-router-dom"
import Login from './Pages/Login'
import Home from './Pages/Home'
import Search from './Pages/Search'
import Movies from './Pages/Movies'
import Myspace from './Pages/Myspace'
import Sparks from './Pages/Sparks'
import Sports from './Pages/Sports'
import Tv from './Pages/Tv'
import Categories from './Pages/Categories'
import Nav from './components/Nav'
import Button from  './Pages/Button'
import Song from './Pages/Song'
import Song1 from './Pages/Song1'
import Noomme from './Pages/Noomme'
import Sportsvideo from './Pages/Sportsvideo'
import Sparksdo from './Pages/Sparksdo'
import Profile from './Pages/Profile'
function App() {
 
   return (
    <>
    <Nav/>
    <br />  
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/search" element={<Search/>}/>
      <Route path="/movies" element={<Movies/>}/>
      <Route path="/myspace" element={<Myspace/>}/>
      <Route path="/sparks" element={<Sparks/>}/>
      <Route path="/sports" element={<Sports/>}/>
      <Route path="/tv" element={<Tv/>}/>
      <Route path="/button" element={<Button/>}/>
      <Route path="/categories" element ={<Categories/>}/>
      <Route path="/song" element={<Song/>}/>
      <Route path="/songooguru" element={<Song1/>}/>
      <Route path="/songsguru" element={<Noomme/>}/>
      <Route path="/sportsvideo" element={<Sportsvideo/>}/>
      <Route path="sparkdo" element={<Sparksdo/>}/>
      <Route path="/profile" element={<Profile/>}/>
    </Routes>
    </>
  )
}

export default App
