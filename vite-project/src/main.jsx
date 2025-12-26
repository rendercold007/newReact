import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
 
import App from './App.jsx'

function Mycode(){
    return(
      <div>
        <h1>Hey this is my code</h1>
      </div>
    )
}

createRoot(document.getElementById('root')).render(
    <div>
    <Mycode />
    <App />
</div>
)
