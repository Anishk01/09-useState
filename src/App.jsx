import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState(0)

  function increaseNum(){
    setnum(num+1)
  }
  function decreaseNum(){
    setnum(num-1)
  }

  return (
    <div className="container">
      <h3>COUNTER</h3>
      <h1>{num}</h1>

      <div style={{display:"flex", gap:"20px"}}>
      
      <button onClick={increaseNum} style={{backgroundColor:"green", color:"white"}}>increase</button>
      <button onClick={decreaseNum} style={{backgroundColor:"red", color:"white"}}>decrease</button>
    </div>

    </div>
  )
}

export default App
