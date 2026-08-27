import React from "react";

import {
  NavLink,
  Outlet,
} from "react-router-dom";

import "../css/Menu.css";

export default function Menu() {

  return (
    <section className="menu-page">

      <div className="menu-header">

        <p>OUR MENU</p>

        <h1>
          Delicious Food For Everyone
        </h1>

        <span>
          Explore our delicious collection
          of freshly prepared dishes.
        </span>

      </div>

      <div className="category-navigation">

        <NavLink
          end
          to="/menu"
          className={({ isActive }) =>
            isActive
              ? "category-link active"
              : "category-link"
          }
        >
          All Foods
        </NavLink>

        <NavLink
          to="/menu/starters"
          className={({ isActive }) =>
            isActive
              ? "category-link active"
              : "category-link"
          }
        >
          Starters
        </NavLink>

        <NavLink
          to="/menu/main-course"
          className={({ isActive }) =>
            isActive
              ? "category-link active"
              : "category-link"
          }
        >
          Main Course
        </NavLink>

        <NavLink
          to="/menu/desserts"
          className={({ isActive }) =>
            isActive
              ? "category-link active"
              : "category-link"
          }
        >
          Desserts
        </NavLink>

        <NavLink
          to="/menu/beverages"
          className={({ isActive }) =>
            isActive
              ? "category-link active"
              : "category-link"
          }
        >
          Beverages
        </NavLink>

      </div>

      <Outlet />

    </section>
  );
}