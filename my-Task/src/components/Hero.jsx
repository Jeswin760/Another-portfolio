import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <h1 className="hero-name">
        Naveen <span className="hero-highlight">Kumar</span>
      </h1>
      <p className="hero-title">Computer Student</p>
      <p className="hero-description">
        Lorem ipsum dolor sit amet consectetur adipisicing porro sequi reprehenderit consectetur
        adipisicing quo distinctio reiciendis, pariatur et laudantium officiis inventore aut.
      </p>
      <a href="#contact" className="hero-button">Get In Touch</a>
    </section>
  );
}

export default Hero;