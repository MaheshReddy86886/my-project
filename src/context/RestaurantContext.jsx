import React, {
  createContext,
  useContext,
} from "react";

const RestaurantContext =
  createContext(null);

export function RestaurantProvider({
  children,
}) {

  const restaurant = {

    name: "FoodVilla",

    location: "Hyderabad, Telangana",

    phone: "+91 98765 43210",

    email: "hello@foodvilla.com",

    address:
      "FoodVilla, Jubilee Hills, Hyderabad",

    openingHours:
      "11:00 AM - 11:00 PM",

  };

  return (
    <RestaurantContext.Provider
      value={restaurant}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {

  const context =
    useContext(RestaurantContext);

  if (!context) {
    throw new Error(
      "useRestaurant must be used inside RestaurantProvider"
    );
  }

  return context;
}