import { useState } from 'react'
import Log from './components/Log.jsx'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Log/>
    </>
  )
}

export default App
