import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SampleApp from './components/SampleApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SampleApp />
    </>
  )
}

export default App
