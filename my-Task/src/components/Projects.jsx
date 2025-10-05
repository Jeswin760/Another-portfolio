import React from 'react';
import './Projects.css';

// Placeholder images for projects
import projectImage1 from '../assets/project1.png'; // Replace with your actual project images
import projectImage2 from '../assets/project2.png';

function Projects() {
  const projects = [
    {
      id: 1,
      image: projectImage1,
      title: 'Business Data Set',
      description: 'Go to Business Data Analysis. I specialize in translating complex data sets into actionable insights that drive business growth and strategic decision-making.',
      technologies: ['Python', 'SQL', 'Power BI'],
    },
    {
      id: 2,
      image: projectImage2,
      title: 'Machine Learning',
      description: 'By combining business acumen with technical skills, I work with algorithms such as regression, classification, clustering, etc. to identify patterns, forecast processes, and optimize business processes.',
      technologies: ['Python', 'TensorFlow', 'Power BI'],
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Project</h2>
      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} className="project-image" />
            </div>
            <div className="project-details">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech-stack">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-pill">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;