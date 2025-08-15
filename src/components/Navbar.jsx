// src/components/Navbar.jsx
import "./Navbar.css";

function Navbar() {
  return (
    <nav>
      <div className="logo">Codantix</div>
      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
