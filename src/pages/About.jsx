import React from "react";

import { useRestaurant } from "../context/RestaurantContext";

import "../css/About.css";

export default function About() {

  const restaurant =
    useRestaurant();

  return (
    <section className="about-page">

      <div className="about-container">

        <div className="about-text">

          <p className="section-label">
            ABOUT FOODVILLA
          </p>

          <h1>
            Where Great Food
            Meets Great Memories
          </h1>

          <p>
            FoodVilla is a modern restaurant
            created for people who love
            delicious food, comfortable
            surroundings and memorable
            dining experiences.
          </p>

          <p>
            Our chefs carefully select
            fresh ingredients and combine
            traditional flavours with modern
            presentation.
          </p>

          <div className="about-stats">

            <div>
              <strong>10+</strong>
              <span>Years Experience</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>Menu Items</span>
            </div>

            <div>
              <strong>10K+</strong>
              <span>Happy Guests</span>
            </div>

          </div>

        </div>

        <div className="about-image">

          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=85"
            alt="FoodVilla restaurant"
          />

        </div>

      </div>

      <div className="about-contact">

        <h2>
          Visit {restaurant.name}
        </h2>

        <p>
          📍 {restaurant.address}
        </p>

        <p>
          📞 {restaurant.phone}
        </p>

      </div>

    </section>
  );
}