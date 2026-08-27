import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import AllFoods from "./pages/AllFoods";
import Starters from "./pages/Starters";
import MainCourse from "./pages/MainCourse";
import Desserts from "./pages/Desserts";
import Beverages from "./pages/Beverages";
import FoodDetails from "./pages/FoodDetails";

import About from "./pages/About";
import Services from "./pages/Services";
import Reservation from "./pages/Reservation";
import Contact from "./pages/Contact";

import { RestaurantProvider } from "./context/RestaurantContext";

import "./App.css";

export default function App() {
  return (
    <RestaurantProvider>
      <BrowserRouter>

        <Navbar />

        <main className="main-content">

          <Routes>

            {/* HOME */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* MENU + NESTED ROUTING */}
            <Route
              path="/menu"
              element={<Menu />}
            >

              {/* /menu */}
              <Route
                index
                element={<AllFoods />}
              />

              {/* /menu/starters */}
              <Route
                path="starters"
                element={<Starters />}
              />

              {/* /menu/main-course */}
              <Route
                path="main-course"
                element={<MainCourse />}
              />

              {/* /menu/desserts */}
              <Route
                path="desserts"
                element={<Desserts />}
              />

              {/* /menu/beverages */}
              <Route
                path="beverages"
                element={<Beverages />}
              />

            </Route>

            {/* FOOD DETAILS */}
            <Route
              path="/menu/:id"
              element={<FoodDetails />}
            />

            {/* OTHER PAGES */}
            <Route
              path="/services"
              element={<Services />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/reservation"
              element={<Reservation />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="not-found">
                  <h1>404</h1>
                  <p>Page not found.</p>
                </div>
              }
            />

          </Routes>

        </main>

        <Footer />

      </BrowserRouter>
    </RestaurantProvider>
  );
}