import React from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import useFetch from "../hooks/useFetch";

import "../css/FoodDetails.css";

export default function FoodDetails() {

  const { id } = useParams();

  const {
    data: food,
    loading,
    error,
  } = useFetch(
    `https://dummyjson.com/recipes/${id}`
  );

  if (loading) {

    return (
      <div className="status">
        <h2>
          Loading food details...
        </h2>
      </div>
    );

  }

  if (error || !food?.id) {

    return (
      <div className="status">

        <h2>
          Food not found
        </h2>

        <Link to="/menu">
          ← Back to Menu
        </Link>

      </div>
    );

  }

  return (
    <section className="details-page">

      <div className="details-card">

        <div className="details-image">

          <img
            src={food.image}
            alt={food.name}
          />

        </div>

        <div className="details-content">

          <span className="details-label">
            {food.cuisine}
          </span>

          <h1>
            {food.name}
          </h1>

          <div className="details-rating">
            ⭐ {food.rating.toFixed(1)}
            <span>
              ({food.reviewCount} reviews)
            </span>
          </div>

          <div className="details-price">
            ₹
            {Math.max(
              149,
              Math.round(
                food.caloriesPerServing * 1.2
              )
            )}
          </div>

          <p>
            {food.instructions?.[0]}
          </p>

          <div className="details-info">

            <div>
              <strong>⏱️ Preparation</strong>
              <span>
                {food.prepTimeMinutes} minutes
              </span>
            </div>

            <div>
              <strong>🔥 Cooking</strong>
              <span>
                {food.cookTimeMinutes} minutes
              </span>
            </div>

            <div>
              <strong>🍽️ Servings</strong>
              <span>
                {food.servings}
              </span>
            </div>

            <div>
              <strong>📊 Difficulty</strong>
              <span>
                {food.difficulty}
              </span>
            </div>

          </div>

          <h3>
            Ingredients
          </h3>

          <ul className="ingredients">

            {food.ingredients?.map(
              (ingredient, index) => (

                <li key={index}>
                  {ingredient}
                </li>

              )
            )}

          </ul>

          <Link
            to="/reservation"
            className="details-book-button"
          >
            Reserve a Table
          </Link>

          <Link
            to="/menu"
            className="back-menu"
          >
            ← Back to Menu
          </Link>

        </div>

      </div>

    </section>
  );
}