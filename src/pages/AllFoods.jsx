import React, { useState } from "react";

import {
  useSearchParams,
} from "react-router-dom";

import FoodCard from "../components/FoodCard";
import SearchBar from "../components/SearchBar";

import useFetch from "../hooks/useFetch";

export default function AllFoods() {

  const [searchParams, setSearchParams] =
    useSearchParams();

  const urlSearch =
    searchParams.get("search") || "";

  const [search, setSearch] =
    useState(urlSearch);

  const apiUrl = urlSearch.trim()
    ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(
        urlSearch.trim()
      )}`
    : "https://dummyjson.com/recipes?limit=0";

  const {
    data,
    loading,
    error,
  } = useFetch(apiUrl);

  const handleSearch = () => {

    const value = search.trim();

    if (value) {

      setSearchParams({
        search: value,
      });

    } else {

      setSearchParams({});

    }
  };

  const recipes =
    data?.recipes || [];

  const foods =
    recipes.map((recipe) => ({

      id: recipe.id,

      name: recipe.name,

      price: Math.max(
        149,
        Math.round(
          recipe.caloriesPerServing * 1.2
        )
      ),

      image: recipe.image,

      type:
        recipe.tags?.includes("Dessert")
          ? "Dessert"
          : recipe.tags?.includes("Biryani")
          ? "Main Course"
          : "Food",

      rating: recipe.rating,

      description:
        recipe.instructions?.[0] ||
        "Freshly prepared delicious food.",

      cuisine: recipe.cuisine,

      prepTime:
        recipe.prepTimeMinutes,

    }));

  return (
    <div className="all-foods">

      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
      />

      {urlSearch && (
        <div className="search-heading">

          Search results for{" "}
          <strong>
            "{urlSearch}"
          </strong>

          <button
            onClick={() => {
              setSearch("");
              setSearchParams({});
            }}
          >
            Clear
          </button>

        </div>
      )}

      {loading && (
        <div className="status">

          <h2>
            Loading delicious foods...
          </h2>

          <p>
            Please wait.
          </p>

        </div>
      )}

      {error && !loading && (
        <div className="status">

          <h2>
            Unable to load foods
          </h2>

          <p>
            {error}
          </p>

        </div>
      )}

      {!loading &&
        !error &&
        foods.length === 0 && (

          <div className="status">

            <h2>
              No foods found
            </h2>

            <p>
              Try Chicken, Biryani, Pizza,
              Pasta or Dessert.
            </p>

          </div>
        )}

      {!loading &&
        !error &&
        foods.length > 0 && (

          <div className="food-grid">

            {foods.map((food) => (

              <FoodCard
                key={food.id}
                food={food}
              />

            ))}

          </div>
        )}

    </div>
  );
}