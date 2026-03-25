import React, { useState } from 'react'

export default function ClickButton() {
    const [counter, setCounter] = useState(0)
    // function handleClick(){
    //     setCounter(c => c + 1)
    // }
  return (
    <div>
        <button onClick={() => setCounter(c => c + 1)}>{counter}</button>
    </div>
  )
}

