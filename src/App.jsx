import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyApp from './pages/Test'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MyApp />
    </>
  )
}

export default App
