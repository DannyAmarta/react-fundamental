import React, { useState } from 'react'

export default function ClickHover() {
  const [counter, setCounter] = useState(0)
      // function handleClick(){
      //     setCounter(c => c + 1)
      // }
    return (
      <div onMouseOver={() => setCounter(c => c + 1)}>
          <h1>{counter}</h1>
      </div>
    )
}

