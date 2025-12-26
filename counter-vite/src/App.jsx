import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

let [counter, setCounter ] = useState(23)

 //let counter = 23 
 const addHomie = () => {
  //counter += 1
  if(counter < 20){
    setCounter(counter+1)
  }
  //setCounter(counter)
  console.log(counter)
 }

 const decreaseHomie = () => {
 // counter -= 1
 if(counter>0){
  setCounter(counter - 1)
}
  console.log(counter)
 }
  return (
    <>
      <h1>Homie still out there  {counter}</h1>
      <h2>Counter homie: {counter}</h2>
      <button onClick={addHomie}>Add homie {counter}</button>
      <br />
      <button onClick={decreaseHomie}>Decrease homie  {counter} </button>
    </>
  )
}

export default App
