import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-500 text-white p-5 flex flex-row justify-between items-center">
      <Link to="/home">Home</Link>
      <Link to="/dashboard">Dashboard</Link>

      <Link to="/content">Content</Link>
      <Link to="/products">Products</Link>
    </nav>
  );
}

export default Navbar;
