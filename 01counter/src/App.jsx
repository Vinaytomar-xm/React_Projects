import { useState } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState(0)

  const addValue = () => {
    setCounter(counter + 1)
    // setCounter(prevCounter => prevCounter + 1)
    // setCounter(prevCounter => prevCounter + 1 )
    // setCounter(prevCounter => prevCounter + 1)
    // setCounter(prevCounter => prevCounter + 1)

  }

  const removeValue = () => {
    setCounter(counter - 1)
  }

  return (
    <>
      <div className="card">
        <h1>Counter App</h1>
        
        {/* <div className="card">
        <button onClick={() => setCounter((count) => count + 1)}>
          count is: {counter}
        </button>
      </div> */}

        <h2>Counter value: {counter}</h2>
        <button
          onClick={addValue}
        >Add value: {counter}</button>
        <button
          onClick={removeValue}
        >remove value: {counter}</button>
        <button onClick={() => setCounter(0)}>Reset</button>
      </div>
    </>
  )
}

export default App
