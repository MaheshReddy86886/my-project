import React from "react";

import FoodCard from "../components/FoodCard";

import useFetch from "../hooks/useFetch";

export default function MainCourse() {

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
        <h2>
          Loading main course...
        </h2>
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

  const mainTags = [
    "Main course",
    "Biryani",
    "Chicken",
    "Beef",
    "Pasta",
    "Indian",
  ];

  let foods =
    (data?.recipes || [])
      .filter((recipe) =>
        recipe.tags?.some((tag) =>
          mainTags.some(
            (mainTag) =>
              tag.toLowerCase() ===
              mainTag.toLowerCase()
          )
        )
      )
      .slice(0, 9)
      .map((recipe) => ({
        id: recipe.id,
        name: recipe.name,
        price: Math.max(
          199,
          Math.round(
            recipe.caloriesPerServing * 1.2
          )
        ),
        image: recipe.image,
        type: "Main Course",
        rating: recipe.rating,
        description:
          recipe.instructions?.[0] ||
          "A delicious main course prepared with fresh ingredients.",
        cuisine: recipe.cuisine,
        prepTime: recipe.prepTimeMinutes,
      }));

  /*
    Make sure Chicken Biryani appears.
    The API provides it as recipe ID 11.
  */

  const biryani =
    data?.recipes?.find(
      (recipe) =>
        recipe.id === 11
    );

  if (
    biryani &&
    !foods.some(
      (food) => food.id === 11
    )
  ) {

    foods.unshift({
      id: biryani.id,
      name: biryani.name,
      price: 299,
      image: biryani.image,
      type: "Main Course",
      rating: biryani.rating,
      description:
        biryani.instructions?.[0] ||
        "Aromatic chicken biryani prepared with fragrant spices.",
      cuisine: biryani.cuisine,
      prepTime:
        biryani.prepTimeMinutes,
    });

  }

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