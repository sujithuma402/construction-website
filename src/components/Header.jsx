import {useState} from 'react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="logo">BLUEPEAK</div>
      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <button className="consult-btn">Free Consultation</button>
    </header>
  );
}

export default Header;