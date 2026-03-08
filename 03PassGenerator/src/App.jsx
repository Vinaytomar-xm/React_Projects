import { useCallback, useEffect, useState, useRef } from 'react'
import './App.css'

function App() {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(8)
  const [numbers, setNumbers] = useState(false)
  const [symbols, setSymbols] = useState(false)

  const generatePassword = useCallback(() => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const nums = '0123456789'
    const syms = '!@#$%^&*()_+~`|}{[]:;?><,./-='

    let validChars = chars
    if (numbers) validChars += nums
    if (symbols) validChars += syms

    let generatedPassword = ''
    for (let i = 0; i < length; i++) {
      generatedPassword += validChars[Math.floor(Math.random() * validChars.length)]
    }
    setPassword(generatedPassword)
  }, [length, numbers, symbols, setPassword])

  useEffect(() => {
    generatePassword()
  }, [length, numbers, symbols, generatePassword])

  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current.setSelectionRange(0, 99) // For mobile devices
    window.navigator.clipboard.writeText(password)
  }, [password])


  return (

    <div className="w-[550px] h-[170px] max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-10 bg-gray-800 text-orange-500">
      <h1 className='text-white text-center my-3 text-xl font-bold '>Password generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-white w-full py-1 px-3"
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 hover:bg-blue-600 transition-colors duration-300'
        >copy</button>

      </div>


      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input 
            type="range"
            min={8}
            max={100}
            value={length}
            className='cursor-pointer w-[100px]'
            onChange={(e) => { setLength(e.target.value) }}
          />
          <label>Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={numbers}
            id="numberInput"
            onChange={() => {
              setNumbers((prev) => !prev);
            }}
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={symbols}
            id="symbolInput"
            onChange={() => {
              setSymbols((prev) => !prev);
            }}
          />
          <label htmlFor="symbolInput">Symbols</label>
        </div>

        <div className="flex shadow rounded-lg overflow-hidden ">
          <button
            onClick={generatePassword}
            className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 hover:bg-blue-600 transition-colors duration-300'
          >generate</button>

        </div>
      </div>
    </div>

  )
}

export default App