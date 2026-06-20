import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import InventarioWW2 from './InventarioWW2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InventarioWW2 />
  </StrictMode>,
)