import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Grade from './compornent/Grade'



createRoot(document.getElementById('root')!).render(

  <StrictMode>

    <Grade /> 
  </StrictMode>
)
