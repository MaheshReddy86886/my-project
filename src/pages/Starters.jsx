import React from "react";

import FoodCard from "../components/FoodCard";

import useFetch from "../hooks/useFetch";

export default function Starters() {

  const {
    data,
    loading,
    error,
  } = useFetch(
    "https://dummyjson.com/recipes?limit=0"
  );

  if (loading) {
    return (
      <div className="status">
        <h2>Loading starters...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status">
        <h2>{error}</h2>
      </div>
    );
  }

  const starterTags = [
    "Bruschetta",
    "Salsa",
    "Salad",
    "Appetizer",
    "Caprese",
  ];

  const foods =
    (data?.recipes || [])
      .filter((recipe) =>
        recipe.tags?.some((tag) =>
          starterTags.some(
            (starter) =>
              tag.toLowerCase() ===
              starter.toLowerCase()
          )
        )
      )
      .slice(0, 9)
      .map((recipe) => ({
        id: recipe.id,
        name: recipe.name,
        price: Math.max(
          129,
          Math.round(
            recipe.caloriesPerServing * 1.1
          )
        ),
        image: recipe.image,
        type: "Starter",
        rating: recipe.rating,
        description:
          recipe.instructions?.[0] ||
          "Fresh and delicious starter.",
        cuisine: recipe.cuisine,
        prepTime: recipe.prepTimeMinutes,
      }));

  return (
    <div className="food-grid">

      {foods.map((food) => (
        <FoodCard
          key={food.id}
          food={food}
        />
      ))}

    </div>
  );
}