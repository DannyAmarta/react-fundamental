import React, { useState } from 'react'
import Modal from './Modal'

function App() {
    const [show, showUp] = useState(false)
  return (
    <div>
        <h1>aha</h1>
        <p>Sigma mewing</p>
        <button onClick={()=> showUp(true)}>Show</button>
        <Modal open={show} onClose={() =>showUp(false)}>Kamu sigma banget sayang</Modal>
    </div>
  )
}

export default App