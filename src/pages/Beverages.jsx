import React from "react";

import FoodCard from "../components/FoodCard";

const beverages = [

  {
    id: "b1",
    name: "Fresh Mango Juice",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=85",
    type: "Beverage",
    rating: 4.8,
    description:
      "Freshly prepared mango juice made from sweet seasonal mangoes.",
    cuisine: "Indian",
    prepTime: 5,
  },

  {
    id: "b2",
    name: "Classic Cold Coffee",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
    type: "Beverage",
    rating: 4.7,
    description:
      "Smooth chilled coffee blended with milk and a creamy finish.",
    cuisine: "Continental",
    prepTime: 8,
  },

  {
    id: "b3",
    name: "Fresh Lemon Mojito",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=85",
    type: "Beverage",
    rating: 4.6,
    description:
      "Refreshing lemon drink with mint and sparkling water.",
    cuisine: "International",
    prepTime: 5,
  },

];

export default function Beverages() {

  return (
    <div className="food-grid">

      {beverages.map((food) => (
        <FoodCard
          key={food.id}
          food={food}
        />
      ))}

    </div>
  );
}