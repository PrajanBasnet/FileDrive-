import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

import './index.css';
import GuestRoute from './components/GuestRoute'
import ProtectedRoute from './components/ProtectedRoute'
import Logout from './pages/Logout'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GuestRoute> <Signup /> </GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><Signup /> </GuestRoute>} />
        <Route path="/login" element={<GuestRoute><Login /> </GuestRoute>} />
        <Route path="/logout" element={<Logout></Logout>}/>
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
