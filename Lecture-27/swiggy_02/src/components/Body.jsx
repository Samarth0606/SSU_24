import React, { useEffect, useState } from 'react'
import RestaurantCard from './RestaurantCard'
import ApiCalling from './ApiCalling'
import Search from './Search';

function Body() {
    let restArray = ApiCalling(); //array 9 ele

    useEffect(()=>{
      if(restArray && restArray.length){
        setAllRestArr(restArray)
      }
    } , [restArray])

    const [allRestArray,setAllRestArr] = useState(restArray);

    function filterTopRatedRestaurant(restArray){
      setAllRestArr( restArray.filter((restaurant)=>restaurant.info.avgRating>=4.3) )
    }
    function resetRestaurant(){
      setAllRestArr(restArray)
    }

  return (
    <div>
        <h1 className='font-bold text-xl m-8'>Restaurants with online food delivery in Delhi</h1>
        <button onClick={()=>filterTopRatedRestaurant(restArray)} className='ml-20 p-2 border rounded-lg'>Rating 4.3+</button>
        <button onClick={()=>resetRestaurant(restArray)} className='mx-2 p-2 border rounded-lg'>Reset</button>
        <div className='border rounded-xl w-58 ml-20 p-2 mt-4'>
          <Search restArray={restArray} setAllRestArr={setAllRestArr} />
        </div>
        <div className='flex flex-wrap w-10/12 m-auto'>
            <RestaurantCard restArray={allRestArray}  />
        </div>
    </div>
  )
}

export default Body