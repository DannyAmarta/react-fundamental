import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [datas, setDatas] = useState([]);  // Initialize as an object

  useEffect(() => {
    axios.get('https://pokeapi.co/api/v2/pokemon/ditto')
      .then(response => {
        console.log(response.data);
        setDatas(response.data);  // Set data directly to response.data
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      {datas.sprites && datas.sprites.front_default ? (  // Check if sprites exist
        <img src={datas.sprites.front_default} alt={datas.name} />
      ) : (
        <p>Loading...</p>  // Show loading message while data is being fetched
      )}
    </div>
  );
}

export default App;
