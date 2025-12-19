import React from 'react'
import Signup from './pages/Signup'
import {BrowserRouter as Router , Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import {ToastContainer} from 'react-toastify'

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/register" element={<Signup/>}/>
          <Route path="/login" element={<Login/>}/>
        </Routes>
        <ToastContainer/>
      </Router>
    </div>
  )
}

export default App
