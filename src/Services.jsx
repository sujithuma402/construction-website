import React from 'react';
import './Services.css';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500',
      title: 'Residential Construction',
      desc: 'Custom-built homes with quality materials and timely delivery.'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500',
      title: 'Commercial Construction',
      desc: 'Modern and durable spaces designed for business growth.'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=500',
      title: 'Maintenance Services',
      desc: 'Complete repair and upkeep solutions for your property.'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500',
      title: 'Interior Planning & Designing',
      desc: 'Smart, stylish interiors tailored to your lifestyle.'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500',
      title: 'Renovation & Remodeling',
      desc: 'Upgrade old spaces into modern, functional designs.'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500',
      title: 'Architectural Plans',
      desc: 'Accurate blueprints and approval-ready designs.'
    }
  ];

  return (
    <section className="services">
      <div className="services-container">
        <h2 className="services-heading">Our Services</h2>
        
        <div className="services-grid">
          {servicesData.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;