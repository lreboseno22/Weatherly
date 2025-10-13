import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/Home';
import ForecastPage from './pages/Forecast';
import SearchPage from './pages/Search';

function App() {

  return (
    <div className='App'>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/forecast/:city' element={<ForecastPage />} />
        <Route path='/search/:city' element={<SearchPage />} />
      </Routes>
    </div>
  )
}

export default App
