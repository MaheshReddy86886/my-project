import React from "react";

import {
  useRestaurant,
} from "../context/RestaurantContext";

import "../css/Contact.css";

export default function Contact() {

  const restaurant =
    useRestaurant();

  return (
    <section className="contact-page">

      <div className="contact-header">

        <p>
          GET IN TOUCH
        </p>

        <h1>
          Contact FoodVilla
        </h1>

        <span>
          We would love to hear from you.
        </span>

      </div>

      <div className="contact-grid">

        <div className="contact-card">

          <div className="contact-icon">
            📍
          </div>

          <h2>
            Location
          </h2>

          <p>
            {restaurant.address}
          </p>

        </div>

        <div className="contact-card">

          <div className="contact-icon">
            📞
          </div>

          <h2>
            Phone
          </h2>

          <p>
            {restaurant.phone}
          </p>

        </div>

        <div className="contact-card">

          <div className="contact-icon">
            ✉️
          </div>

          <h2>
            Email
          </h2>

          <p>
            {restaurant.email}
          </p>

        </div>

      </div>

      <div className="contact-hours">

        <h2>
          Opening Hours
        </h2>

        <p>
          🕐 {restaurant.openingHours}
        </p>

      </div>

    </section>
  );
}