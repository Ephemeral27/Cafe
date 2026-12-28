import { useState } from 'react'
//import heroImg from './assets/hero.png'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
import './App.css'
import { items } from './data/items'
import Item from "./Item";
import Order from './Order';
import Home from './Home';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';
function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/order" element={<Order />} />

                {/*<Route path="/cart" element={<Cart />} />*/}

            </Routes>

        </BrowserRouter>
      
  )
}

export default App
