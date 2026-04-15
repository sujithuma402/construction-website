import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about">
      <div className="about-container">
        <h2 className="about-heading">About Us</h2>
        <div className="about-image" style={{
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #FDB913 0%, #E5A700 100%)',
  borderRadius: '12px',
  height: '400px',
  color: '#FFFFFF'
}}>
  <div style={{fontSize: '120px', marginBottom: '20px'}}>🏗️</div>
  <h3 style={{fontSize: '28px', fontWeight: '600', margin: 0}}>15+ Years</h3>
  <p style={{fontSize: '16px', margin: '8px 0 0 0'}}>Building Dreams</p>
</div>
        
                    <p>
              We are a leading construction company with 15+ years of experience. 
              We have completed 500+ successful projects across India with 100% 
              client satisfaction.
            </p>
            <p>
              Our team handles residential, commercial, and industrial projects. 
              We focus on quality, transparency, and on-time delivery for every project.
            </p>
            
            <div className="about-stats">
              <div className="stat-box">
                <h3>15+</h3>
                <p>Years</p>
              </div>
              <div className="stat-box">
                <h3>500+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-box">
                <h3>100%</h3>
                <p>Quality</p>
              </div>
            </div>
          </div>
        
      
    </section>
  );
};

export default About;