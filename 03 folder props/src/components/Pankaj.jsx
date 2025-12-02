import React from 'react'

const Pankaj = (prpos) => {
    console.log(prpos.user)
  return (
            <div className='card'>
                <img src={prpos.img} alt="" />
                <h1>{prpos.user}{prpos.age}</h1>
                <p>A student of mit muzaffarpur bihar</p>
                <button>view profile</button>
            </div>
  )
}


export default Pankaj