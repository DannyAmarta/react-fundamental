import React from 'react'

export default function Try( {heroName} ) {
     if(heroName === "Joker") throw new Error('not a hero')
  return (
    <div>
        {heroName}
    </div>
  )
}
