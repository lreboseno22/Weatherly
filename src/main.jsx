// import { StrictMode } from 'react' Removed to avoid double fetch from api
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { CityProvider } from './context/CityContext.jsx'

createRoot(document.getElementById('root')).render(
    <CityProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </CityProvider>,
)
