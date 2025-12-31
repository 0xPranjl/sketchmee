import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Success from './Success';
import Erroro from './Erroro';
import Sketchmee from "./Sketchmee";
import  About from './About';
import Terms from './Terms';
import Privacy from './Privacy';
import Refund from './Refund';
function App() {
  return (
    <>
      <BrowserRouter>
          <Routes>
            <Route path="/" element={<Sketchmee/>} />
            <Route path="/success/:orderId" element={<Success/>} />
            <Route path="/error" element={<Erroro/>} />
            <Route path="/About" element={<About/>}/>
                 <Route path="/Terms" element={<Terms/>}/>
                     <Route path="/Privacy" element={<Privacy/>}/>
                     <Route path="/Refund" element={<Refund/>}/>
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
