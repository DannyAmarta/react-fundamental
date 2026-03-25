import React from 'react'
import ReactDOM from 'react-dom'

function Pokemonportal( {click, children, onClose} ) {
    if(!click) return null
  return ReactDOM.createPortal(
    <div style={{
          position: 'absolute',
          top: '0',
          bottom: '0',
          left: '0',
          right: '0',
          display: 'grid',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0,0,0,0.3)',
        }}>

        {children}
        <button onClick={onClose}>Back</button>
    </div>
  ,document.getElementById('modal'))
}

export default Pokemonportal