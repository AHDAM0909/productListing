import React from 'react'
import { useState } from 'react'
const StateComponent = () => {
  const [name, setName] = useState("Ahdam")
  const [count, setCount] = useState(0)
  return (

    <div><h1>Name:{name} </h1>
    <p>Count: {count}</p>
    <div className="clickbtn">
      <button onClick={()=> setCount(count + 1)}>Increase</button>
      <button onClick={()=> setCount(count - 1)}>Decrease</button>
    </div>
    </div>
  )
}

export default StateComponent