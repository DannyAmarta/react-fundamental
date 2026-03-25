import React from 'react'
import Try from './Try'
import TryCatch from './TryCatch'

export default function App() {
  return (
    <div>
        <TryCatch>
            <Try heroName="Himmel"></Try>
            <Try heroName="Frieren"></Try>
            <Try heroName="Joker"></Try>
        </TryCatch>
    </div>
  )
}

