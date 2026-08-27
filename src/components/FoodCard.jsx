import React from "react";

import { Link } from "react-router-dom";

import "../css/FoodCard.css";

export default function FoodCard({ food }) {

  return (
    <article className="food-card">

      <div className="food-image-wrapper">

        <img
          src={food.image}
          alt={food.name}
          className="food-image"
          loading="lazy"
        />

        <span className="food-badge">
          {food.type || "Food"}
        </span>

      </div>

      <div className="food-content">

        <div className="food-title-row">

          <h2>{food.name}</h2>

          <span className="rating">
            ⭐ {Number(food.rating || 4.5).toFixed(1)}
          </span>

        </div>

        <p className="food-price">
          ₹{food.price}
        </p>

        <p className="food-description">
          {food.description}
        </p>

        <div className="food-meta">

          {food.cuisine && (
            <span>
              🍴 {food.cuisine}
            </span>
          )}

          {food.prepTime && (
            <span>
              ⏱️ {food.prepTime} min
            </span>
          )}

        </div>

        <Link
          to={`/menu/${food.id}`}
          className="details-button"
        >
          View Details →
        </Link>

      </div>

    </article>
  );
}