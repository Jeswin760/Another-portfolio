import React from 'react';
import './Technologies.css';

// Import your images or use SVGs/icon libraries
// For demonstration, I'm using placeholder paths.
// You'll need to place your actual images in the src/assets folder
// or similar and import them.
import pythonLogo from '../assets/python-logo.png';
import sqlLogo from '../assets/js.png';
import jsLogo from '../assets/excel.png';
import azureLogo from '../assets/teablu.png';
import excelLogo from '../assets/sql.png';
import powerpointLogo from '../assets/powerbi.png';
import aws from '../assets/aws.png';
import Java from '../assets/Java.png';
import git from '../assets/git.png';
import pandas from '../assets/pandas.png';
import numpy from '../assets/num.png';
import vs from '../assets/vs.png';
function Technologies() {
  const techImages = [
    { src: pythonLogo, alt: 'Python' },
    { src: sqlLogo, alt: 'SQL' },
    { src: jsLogo, alt: 'JavaScript' },
    { src: azureLogo, alt: 'Azure Cloud' },
    { src: excelLogo, alt: 'Excel' },
    { src: powerpointLogo, alt: 'PowerPoint' },
    {src: aws, alt: 'AWS'},
    {src:Java, alt: 'Java'},
    {src:git, alt:'git'},
    {src:pandas, alt:'pandas'},
    {src:numpy, alt:'numpy'},
    {src:vs, alt:'vs'},
  ];

  return (
    <section id="technologies" className="technologies-section">
      <h2 className="section-title">Technologies</h2>
      <div className="tech-grid">
        {techImages.map((tech, index) => (
          <div className="tech-item" key={index}>
            <img src={tech.src} alt={tech.alt} className="tech-logo" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Technologies;