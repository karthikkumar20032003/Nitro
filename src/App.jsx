import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Frontpage from "./Frontpage.jsx"
import Workerlogin from './Workerlogin.jsx';
import Adminlogin from './Adminlogin.jsx';
import Workersignup from './Workersignup.jsx';


function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Frontpage/>}></Route>
        <Route path="/workerlogin" element={<Workerlogin/>}></Route>
        <Route path="/adminlogin" element={<Adminlogin/>}></Route>
        <Route path="/workersignup" element={<Workersignup/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
