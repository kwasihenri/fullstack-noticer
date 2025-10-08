import React from 'react'
import { Routes, Route, BrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import Signin from './pages/Signin'
import Profile from './pages/Profile'
import Manage from './pages/Manage'

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/me" element={<Profile />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/logout" element={<Signin />} />
            <Route path="/manage" element={<Manage />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App