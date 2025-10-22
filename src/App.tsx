import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <h1>Contador</h1>
      <p className="count">{count}</p>
      {count === 19 && (
        <p className="success">Parabéns você conseguiu </p>
      )}
      <div className="card">
        <button onClick={() => setCount((count) => count + 3)}>
           Somar
        </button>
        <button onClick={() => setCount((count) => count -2)}>
           Diminuir
        </button>
      </div>

      
      
    </>
  )
}

export default App
