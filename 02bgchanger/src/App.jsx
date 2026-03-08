import { useState } from 'react'
import './App.css'

function App() {
  const [index, setIndex] = useState('bg-olive-500')

  const colors = () => [
    'bg-red-500',
    'bg-green-500',
    'bg-blue-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-gray-500',
    'bg-indigo-500',
    'bg-teal-500',
    'bg-orange-500',
    'bg-cyan-500',
    'bg-lime-500',
    'bg-rose-500',
    'bg-fuchsia-500',
    'bg-violet-500',
    'bg-slate-500',
  ]

  const changeBg = () => {
    const randomColor = colors()[Math.floor(Math.random() * colors().length)]
    setIndex(randomColor)
  }


  return (
    <>
      <div
        className={`h-screen  flex items-center justify-center above-12
      transition-colors duration-700 ease-in-out ${index}`}
      >
        {/* SAME LINE CONTENT */}
        <div className="flex items-center gap-6 bg-white px-6 py-4 rounded-xl shadow-lg">
          <h1 className="text-xl font-semibold">
            Background color: {index.replace('bg-', '').replace('-500', '')}
          </h1>

          <button
            onClick={changeBg}
            className="px-6 py-2 bg-black text-white rounded-lg
          hover:scale-105 transition-transform duration-300"
          >
            Change BG
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-6  bg-white px-6 py-4 rounded-xl shadow-lg">
          <button
            onClick={() => setIndex("bg-red-500")}
            className="outline-none px-6 py-2 rounded-lg text-white shadow-lg hover:scale-105 transition-transform duration-300"
            style={{ backgroundColor: "red" }}
          >Red</button>
          <button
            onClick={() => setIndex("bg-green-500")}
            className="outline-none px-6 py-2 rounded-lg text-white  shadow-lg  hover:scale-105 transition-transform duration-300"
            style={{ backgroundColor: "green" }}
          >Green</button>
          <button
            onClick={() => setIndex("bg-blue-500")}
            className="outline-none px-6 py-2 rounded-lg text-white shadow-lg hover:scale-105 transition-transform duration-300"
            style={{ backgroundColor: "blue" }}
          >Blue</button>
        </div>

      </div>
    </>
  );

}

export default App
