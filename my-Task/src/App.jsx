import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Contact from './components/Contact.jsx'
import Projects from './components/Projects.jsx';
import Footer from './components/Footer.jsx';
import './App.css'; 
import Technologies from './components/Technologies.jsx';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Technologies />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;