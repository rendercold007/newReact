import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className='bg-red-500 text-black p-4 rounded-xl'>Real Madrid</h1>
     <Card username="aniket" btnText="Follow"/>
     <Card username="vishal" btnText="Move here"/>
</>
  )}
export default App
