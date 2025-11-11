import React, { useState, useEffect } from "react";
import { FaShieldAlt } from "react-icons/fa";
import "./Header.css";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`home-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">
        <FaShieldAlt className="logo-icon" />
        <h1>EduPortal</h1>
      </div>
      <nav className="nav-buttons">
        <button className="nav-btn">About</button>
        <button className="nav-btn">Contact</button>
        <button className="nav-btn">Help</button>
      </nav>
    </header>
  );
}

export {Header};