import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="navbar">
        <h1 className="logo">UsmanWeb</h1>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="section hero">
        <h2>Welcome to Usman’s Website</h2>
        <p>Professional websites that are fast, responsive, and modern.</p>
        <button className="btn">Get Started</button>
      </section>

      <section id="services" className="section services">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Web Design</h3>
            <p>Beautiful and modern website layouts tailored to your business.</p>
          </div>
          <div className="card">
            <h3>Development</h3>
            <p>Full-stack development with speed and security in mind.</p>
          </div>
          <div className="card">
            <h3>SEO</h3>
            <p>Rank higher on Google with proper SEO techniques.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2>Contact Us</h2>
        <p>Email: usman@example.com</p>
        <p>Phone: +92 300 1234567</p>
      </section>

      <footer className="footer">
        <p>© 2025 UsmanWeb. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
