import React, { useEffect, useState } from 'react'
import Pokemonportal from './Pokemonportal';
import axios from 'axios'

function App() {
  const [name, setName] = useState(" ");
  const [click, setClick] = useState(false)
  const [datas, setDatas] = useState([]);

  useEffect(() => {
    axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
    .then(response => {
      console.log(response.data)
      setDatas(response.data)
    })
    .catch(error =>{
      console.log(error)
    })
  },[name])

  return (
    <div>
      <h1>Pokemon</h1>
      <p>Pokémon, short for Pocket Monsters, is a Japanese media franchise centered around fictional creatures called Pokémon, which humans (called Pokémon Trainers) catch and train to battle each other. The franchise includes video games, an animated series, a trading card game, and other related media, and is one of the most successful media franchises worldwide. </p>
      <input type='text' onChange={event => {setName(event.target.value)}}></input><br/><br/>
      <button onClick={() => setClick(true)}>Show pokemon</button>
      <Pokemonportal click={click} onClose={() => setClick(false)}>
        {datas.sprites && datas.sprites.front_default != null ?
        (<img src={datas.sprites.front_default}></img>) : (<p>loading..</p>)}
      </Pokemonportal>
    </div>
  )
}

export default App