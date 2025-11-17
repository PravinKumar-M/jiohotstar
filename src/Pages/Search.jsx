import React from 'react'
import {useState} from "react"
import { useNavigate } from 'react-router-dom';
const Search = () => {
  const [Search,setSearch]=useState("");
   const movies= [
    {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8818/1760541858818-i",
tittle:"Sathi Thirumagan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7698/1748278557698-h",
tittle:"Tourist Family",
rating:"4.5"

   },
   
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1188/1541188-i-2d5656878322",
tittle:"Esswaran",
rating:"3.8"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5711/1375711-i-0d080672a928",
tittle:"Bahubali 2",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8179/1408179-i-1e22306c7669",
tittle:"MGR Mahan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/2025/1737370432025-i",
tittle:"Fast",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3120/1423120-i-65faa7bf8578",
tittle:"Prince",
rating:"3.5"

   },
     {
image:" https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8350/1760940788350-i",
tittle:"Bigboss",
rating:"3.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1888/1757421121888-i",
tittle:"SuperSinger",
rating:"4.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5210/1759115985210-i",
tittle:"Cooku komali",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/9588/1760035369588-i",
tittle:"Mirai",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7826/1760094527826-i",
tittle:"The Child",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3073/1753444033073-i",
tittle:"12 Pass",
rating:"4.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3694/1725561503694-i",
tittle:"Kill",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5194/1759315285194-i",
tittle:"Final destination",
rating:"4.2"

   },
   {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8818/1760541858818-i",
tittle:"pishaikaran",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7698/1748278557698-h",
tittle:"Famous",
rating:"4.5"

   },
   
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1188/1541188-i-2d5656878322",
tittle:"simbu",
rating:"3.8"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5711/1375711-i-0d080672a928",
tittle:"Bahubali 1",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8179/1408179-i-1e22306c7669",
tittle:"sathy",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/2025/1737370432025-i",
tittle:"slow",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3120/1423120-i-65faa7bf8578",
tittle:"Queen",
rating:"3.5"

   },
     {
image:" https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8350/1760940788350-i",
tittle:"Bigboss",
rating:"3.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1888/1757421121888-i",
tittle:"SuperSinger",
rating:"4.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5210/1759115985210-i",
tittle:"Cooku komali",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/9588/1760035369588-i",
tittle:"Mirai",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7826/1760094527826-i",
tittle:"The Child",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3073/1753444033073-i",
tittle:"12 Pass",
rating:"4.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3694/1725561503694-i",
tittle:"Kill",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5194/1759315285194-i",
tittle:"Final destination",
rating:"4.2"

   },
   {
   image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/4653/1757660074653-i",
   tittle:"Openhire",
   rating:"5"
   },
    {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8818/1760541858818-i",
tittle:"Sathi Thirumagan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7698/1748278557698-h",
tittle:"Tourist Family",
rating:"4.5"

   },
   
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1188/1541188-i-2d5656878322",
tittle:"Esswaran",
rating:"3.8"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5711/1375711-i-0d080672a928",
tittle:"Bahubali 2",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8179/1408179-i-1e22306c7669",
tittle:"MGR Mahan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/2025/1737370432025-i",
tittle:"Fast",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3120/1423120-i-65faa7bf8578",
tittle:"Prince",
rating:"3.5"

   },
     {
image:" https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8350/1760940788350-i",
tittle:"Bigboss",
rating:"3.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1888/1757421121888-i",
tittle:"SuperSinger",
rating:"4.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5210/1759115985210-i",
tittle:"Cooku komali",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/9588/1760035369588-i",
tittle:"Mirai",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7826/1760094527826-i",
tittle:"The Child",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3073/1753444033073-i",
tittle:"12 Pass",
rating:"4.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3694/1725561503694-i",
tittle:"Kill",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5194/1759315285194-i",
tittle:"Final destination",
rating:"4.2"

   },
   {
   image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/4653/1757660074653-i",
   tittle:"Openhire",
   rating:"5"
   },
  {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8818/1760541858818-i",
tittle:"Sathi Thirumagan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7698/1748278557698-h",
tittle:"Tourist Family",
rating:"4.5"

   },
   
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1188/1541188-i-2d5656878322",
tittle:"Esswaran",
rating:"3.8"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5711/1375711-i-0d080672a928",
tittle:"Bahubali 2",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8179/1408179-i-1e22306c7669",
tittle:"MGR Mahan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/2025/1737370432025-i",
tittle:"Fast",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3120/1423120-i-65faa7bf8578",
tittle:"Prince",
rating:"3.5"

   },
     {
image:" https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8350/1760940788350-i",
tittle:"Bigboss",
rating:"3.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1888/1757421121888-i",
tittle:"SuperSinger",
rating:"4.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5210/1759115985210-i",
tittle:"Cooku komali",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/9588/1760035369588-i",
tittle:"Mirai",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7826/1760094527826-i",
tittle:"The Child",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3073/1753444033073-i",
tittle:"12 Pass",
rating:"4.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3694/1725561503694-i",
tittle:"Kill",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5194/1759315285194-i",
tittle:"Final destination",
rating:"4.2"

   },
   {
   image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/4653/1757660074653-i",
   tittle:"Openhire",
   rating:"5"
   },
    {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8818/1760541858818-i",
tittle:"Sathi Thirumagan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7698/1748278557698-h",
tittle:"Tourist Family",
rating:"4.5"

   },
   
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1188/1541188-i-2d5656878322",
tittle:"Esswaran",
rating:"3.8"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5711/1375711-i-0d080672a928",
tittle:"Bahubali 2",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8179/1408179-i-1e22306c7669",
tittle:"MGR Mahan",
rating:"4"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/2025/1737370432025-i",
tittle:"Fast",
rating:"3.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3120/1423120-i-65faa7bf8578",
tittle:"Prince",
rating:"3.5"

   },
     {
image:" https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/8350/1760940788350-i",
tittle:"Bigboss",
rating:"3.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/1888/1757421121888-i",
tittle:"SuperSinger",
rating:"4.5"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5210/1759115985210-i",
tittle:"Cooku komali",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/9588/1760035369588-i",
tittle:"Mirai",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/7826/1760094527826-i",
tittle:"The Child",
rating:"4.6"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3073/1753444033073-i",
tittle:"12 Pass",
rating:"4.0"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/3694/1725561503694-i",
tittle:"Kill",
rating:"4.1"

   },
     {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5194/1759315285194-i",
tittle:"Final destination",
rating:"4.2"

   },
   {
   image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/4653/1757660074653-i",
   tittle:"Openhire",
   rating:"5"
   }
     , {
image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_384/sources/r1/cms/prod/5210/1759115985210-i",
tittle:"Cooku komali",
rating:"4.1"

   }


   
    
]
const navigate=useNavigate();
function play(){
navigate("/song");
}


  const filtered = movies.filter(item => item.tittle.toLowerCase().includes(Search.toLowerCase()))
  return (
    <div>
    <div className='div'>
     <center className='cent' >  
     <input className='search'type="text" value={Search} onChange={e=> setSearch(e.target.value)} placeholder='Search movies'/> <button><img className='buut' src="https://imgs.search.brave.com/R-Fm48sPrTQ5O-MnKW8zJnZj_YY4UmP2O5VTnOAT9V8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/cG5nbWFydC5jb20v/ZmlsZXMvOC9TZWFy/Y2gtQnV0dG9uLVBO/Ry1GaWxlLURvd25s/b2FkLUZyZWUucG5n"/></button></center>

</div>
 <div className='p1'> 
  {filtered.map((item,index)=>(<div  key={index}className='homebutton' >
 <div >    {<img src={item.image} className='page-1'/>}
  <h3>{item.tittle}</h3>
  <h3>Rating:{item.rating}</h3></div>
  <button className='playbutton'onClick={play}>Watch</button> <button className='playbutton2'>+</button></div>))}  
    
  </div>
  </div>
  )
}

export default Search
