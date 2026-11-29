import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
    .then((response) => {
      setJokes(response.data)
    })
    .catch((error) => {
      console.error('Error fetching jokes:', error)
    })
  }, [])

  return (
    <>
      <h1>This is the Front-end</h1>
      <p>Jokes : {jokes.length}</p>

      {
        jokes.map((joke) => (
          <div key={joke.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h1>Joke : {joke.id}</h1>
            <h3>{joke.title}</h3>
            <p>{joke.content}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
