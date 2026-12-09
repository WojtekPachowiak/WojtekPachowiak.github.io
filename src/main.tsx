import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <header className="flex items-center justify-between">
      <h1 className="">Wojciech Pachowiak</h1>
      <div className="flex items-center ">
      <a href="#">About</a>
      <a href="">Notes</a>
      <a href="#"></a>
      </div>
    </header>
    <App />
  </StrictMode>,
)
