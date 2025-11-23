import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './pages/home.jsx'
import Slider2 from './pages/slider2.jsx'
import Slider1 from './pages/slider1.jsx'
import Header from './components/header.jsx'
import Footer from './components/footer.jsx'
import About from './pages/about.jsx'
import Contract from './pages/contrakt.jsx'
import Marka from './pages/marka.jsx'
import Cont from './pages/cont.jsx'
import Agtech from './pages/agtech.jsx'
import Chemis from './pages/chemis.jsx'
import  Tec from './pages/tec.jsx'
import  Bloc from './pages/bloc.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contrakt" element={<Contract />} />
        <Route path="/marka" element={<Marka />} />
        <Route path="/cont" element={<Cont />} />
        <Route path="/agtech" element={< Agtech/>} />
        <Route path="/chemis" element={< Chemis/>} />
        <Route path="/tec" element={< Tec/>} />
        <Route path="/bloc" element={< Bloc/>} />
        <Route path="/home" element={<Home />} />
      </Routes>
      <Footer/>
    </Router>
  </StrictMode>,
)