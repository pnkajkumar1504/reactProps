import React from 'react'
import card from './components/card'

const App = () => {
  return (
  <div>
    <div className='card'>
      <h1>This is  card</h1>
      <h3>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam tempora repellat, asperiores nesciunt molestias ratione perferendis vitae velit quo amet quae ipsam officiis cupiditate quia suscipit quas ad! Dolor velit illo quos incidunt accusantium quod numquam fugit odit.</h3>
      
    </div>
      {card()}
  </div>
  )
}

export default App