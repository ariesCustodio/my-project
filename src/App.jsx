import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = () => <h2>Home Page</h2>;
const About = () => <h2>About Page</h2>;
const Contact = () => <h2>Contact Page</h2>;


function App() {
  return (
    <BrowserRouter>
      <nav>
        <li><Link to = "/home">Home</Link></li>
        <li><Link to = "/about">About</Link></li>
        <li><Link to = "/contact">Contact</Link></li>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      </BrowserRouter>
  )
}

export default App;