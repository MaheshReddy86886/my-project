import React from "react";
import { NavLink } from "react-router-dom";

import "../css/Navbar.css";

export default function Navbar() {

  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header className="navbar">

      <div className="navbar-container">

        <NavLink
          to="/"
          className="logo"
        >
          🍽️ <span>FoodVilla</span>
        </NavLink>

        <nav className="navbar-links">

          <NavLink
            to="/"
            className={getLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/menu"
            className={getLinkClass}
          >
            Menu
          </NavLink>

          <NavLink
            to="/services"
            className={getLinkClass}
          >
            Services
          </NavLink>

          <NavLink
            to="/about"
            className={getLinkClass}
          >
            About
          </NavLink>

          <NavLink
            to="/reservation"
            className={getLinkClass}
          >
            Reservation
          </NavLink>

          <NavLink
            to="/contact"
            className={getLinkClass}
          >
            Contact
          </NavLink>

        </nav>

      </div>

    </header>
  );
}