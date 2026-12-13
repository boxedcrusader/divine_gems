import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/young-serif'
import '@fontsource-variable/figtree'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
