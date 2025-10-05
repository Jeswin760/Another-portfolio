import React from 'react';
import './Navbar.css';
import { FaLinkedin, FaGithub } from 'react-icons/fa'; 

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">NAVEEN</div>
      <ul className="navbar-links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#technologies">Tech</a></li>
        <li><a href="#projects">Project</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="navbar-social">
        <a href="https://www.linkedin.com/in/naveen-kumar-g-21861b2a5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
      </div>
    </nav>
  );
}

export default Navbar;