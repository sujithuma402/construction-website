import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-container">
        <h2 className="contact-heading">Contact Us</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-box">
              <h4>📍 Address</h4>
              <p>123 Main Street, Tenkasi, Tamil Nadu</p>
            </div>
            
            <div className="info-box">
              <h4>📞 Phone</h4>
              <p>+91 9566448596</p>
            </div>
            
            <div className="info-box">
              <h4>📧 Email</h4>
              <p>contact@company.com</p>
            </div>
            
            <div className="info-box">
              <h4>🕒 Timing</h4>
              <p>Mon - Sat: 9 AM - 6 PM</p>
            </div>
          </div>

          <div className="contact-form">
            <form>
              <input type="text" placeholder="Your Name" className="form-input" />
              <input type="email" placeholder="Your Email" className="form-input" />
              <input type="tel" placeholder="Phone Number" className="form-input" />
              <textarea placeholder="Message" className="form-input" rows="4"></textarea>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;