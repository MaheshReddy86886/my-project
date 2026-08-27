import React from "react";

import { Link } from "react-router-dom";

import "../css/Home.css";

export default function Home() {

  return (
    <section className="home">

      <div className="home-overlay">

        <div className="home-content">

          <p className="home-label">
            WELCOME TO FOODVILLA
          </p>

          <h1>
            Delicious Food.
            <br />
            <span>Beautiful Moments.</span>
          </h1>

          <p className="home-description">
            Experience fresh ingredients,
            authentic flavours and warm
            hospitality in every bite.
          </p>

          <div className="home-buttons">

            <Link
              to="/menu"
              className="home-primary"
            >
              Explore Menu
            </Link>

            <Link
              to="/reservation"
              className="home-secondary"
            >
              Reserve a Table
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}