import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import SignUp from './components/SignUp'
import { NavBar } from './components/NavBar'
import { Route, Router, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return 
    (
      <Router>
        <Routes>
          <Route path='/'element={<SignUp />} />
           <Route path='/login'element={<Login />} />
            <Route path='/navbar'element={<NavBar />} />

        </Routes>
      </Router>
    )
}

export default App
