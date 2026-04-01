import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Notices from './Pages/Notices';
import Projects from './Pages/Projects';
import Contact from './Pages/Contact';
import Service from './Pages/Service';
import logo from './logo.svg';
import './App.css';


function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Notices" element={<Notices />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Service />} />     
          </Routes>
          <image src={logo} className="App-logo" alt="logo" />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;          
       