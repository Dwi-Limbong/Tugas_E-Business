import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navStyle = { margin: "0 10px", textDecoration: "none", color: "#007bff" };

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={navStyle}>Home</Link>
      <Link to="/about" style={navStyle}>About</Link>
      <Link to="/contact" style={navStyle}>Contact Us</Link>
      <Link to="/login" style={navStyle}>Login</Link>
    </nav>
  );
};

export default Navbar;