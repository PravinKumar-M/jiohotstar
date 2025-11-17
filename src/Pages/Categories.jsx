 import React from 'react'
 
 const Categories = () => {
  const data=[{
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/discovery/PROD/browse-tray/Sparks.png"
  },
  {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/discovery/PROD/browse-tray/News.jpg"
  },
  {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/discovery/PROD/browse-tray/TV.jpg"
  },
  {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/feature/categories/Movie.jpg"
  },
  {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/discovery/PROD/browse-tray/Sports.jpg"
  }
   ]
   const hotstar=[
    {
      image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/5598/1739441155598-a"
    },
    {
      image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/3703/1747996723703-a"
    },
    {
      image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/5731/1739780835731-a"
    },{
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/7816/1739359307816-a"},
    {
      image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/583/1739358280583-a"
    }
   ]
   const language=[{
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6661/1526661-a-00b818b5bc0e"
   },
   {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6660/1526660-a-afdd1ecfd8ae"
   },

   {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6682/1526682-a-fd4e220ba563"
   },
   {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6685/1526685-a-5f5995a53f61"
   },
   {
    image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/6672/1526672-a-eafe6913c6c8"
   }
]
const genres= [{
  image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/1112/1750239101112-a"
},
{
  image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/5285/1535285-a-88035ca1ae69"
},
{
  image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/5284/1535284-a-656c6b45a905"
},
{
  image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/5264/1535264-a-9e7871687c76"
},{
  image:"https://img10.hotstar.com/image/upload/f_auto,q_90,w_1920/sources/r1/cms/prod/5292/1535292-a-5739f9c84b63"
}
]


   return (
     <div className='catego'>
       <div >
        {
          data.map((item,i)=>(<li className='cat-1' key={i}>{<img src={item.image}/>}</li>))
        }
       </div>
       <div >
        {
          hotstar.map((item,i)=>(<li className='cat-1' key={i}>{<img src={item.image}/>}</li>))
        }
       </div>
        <div >
        {
          language.map((item,i)=>(<li className='cat-1' key={i}>{<img src={item.image}/>}</li>))
        }
       </div>
        <div >
        {
          genres.map((item,i)=>(<li className='cat-1' key={i}>{<img src={item.image}/>}</li>))
        }
       </div>
     </div>
   )
 }
 
 export default Categories
 

