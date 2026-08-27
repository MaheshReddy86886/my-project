import React from "react";

import FoodCard from "../components/FoodCard";

import useFetch from "../hooks/useFetch";

export default function Desserts() {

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
        <h2>Loading desserts...</h2>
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

  const dessertTags = [
    "Dessert",
    "Cookies",
    "Baking",
    "Sweet",
    "Cake",
  ];

  const foods =
    (data?.recipes || [])
      .filter((recipe) =>
        recipe.tags?.some((tag) =>
          dessertTags.some(
            (dessert) =>
              tag.toLowerCase() ===
              dessert.toLowerCase()
          )
        )
      )
      .slice(0, 9)
      .map((recipe) => ({
        id: recipe.id,
        name: recipe.name,
        price: Math.max(
          99,
          Math.round(
            recipe.caloriesPerServing * 0.8
          )
        ),
        image: recipe.image,
        type: "Dessert",
        rating: recipe.rating,
        description:
          recipe.instructions?.[0] ||
          "A delicious sweet dessert.",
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