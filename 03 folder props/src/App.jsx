import React from 'react'
import Pankaj from './components/Pankaj'

const App = () => {
  return (
    <div className='parent'>
      
      <Pankaj user='Prem' age={25} img='https://images.unsplash.com/photo-1760800327881-c56a3b64ff6b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500' />
      <Pankaj user='Manish' age={22} img='https://images.unsplash.com/photo-1760687618915-74b499fa5c30?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500' />
      

      
    </div>
  )
}

export default App