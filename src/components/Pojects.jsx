import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500',
      title: 'Modern Villa',
      location: 'Chennai'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500',
      title: 'Metro Business Hub',
      location: 'Bangalore'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500',
      title: 'Green Meadows Residence',
      location: 'Hyderabad'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=500',
      title: 'Skyline Retail Plaza',
      location: 'Mumbai'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500',
      title: 'Heritage Home Renovation',
      location: 'Delhi'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500',
      title: 'Palm Grove Apartments',
      location: 'Pune'
    }
  ];

  return (
    <section className="projects">
      <div className="projects-container">
        <h2 className="projects-heading">Our Projects</h2>
        
        <div className="projects-grid">
          {projectsData.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-location">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;