import React, { useState } from 'react'

function Search({setAllRestArr,restArray}) {

    function handleInp(searchedText){
        setAllRestArr( restArray.filter((restaurant)=> restaurant.info.name.toLowerCase().includes(searchedText.toLowerCase())) )
    }

  return (
    <div>
        <input onChange={(e)=>handleInp(e.target.value)} type="text" placeholder='Search here...' />
    </div>
  )
}

export default Search