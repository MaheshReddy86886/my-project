import React from "react";

import "../css/Services.css";

const services = [

  {
    icon: "🍽️",
    title: "Dine In",
    description:
      "Enjoy freshly prepared meals in our comfortable restaurant environment.",
  },

  {
    icon: "📦",
    title: "Takeaway",
    description:
      "Order your favourite dishes and take them home fresh and delicious.",
  },

  {
    icon: "🎉",
    title: "Private Events",
    description:
      "Celebrate birthdays, parties and special occasions with us.",
  },

  {
    icon: "🚚",
    title: "Food Delivery",
    description:
      "Get your favourite FoodVilla dishes delivered directly to your doorstep.",
  },

];

export default function Services() {

  return (
    <section className="services-page">

      <div className="services-header">

        <p>
          WHAT WE OFFER
        </p>

        <h1>
          Our Services
        </h1>

        <span>
          Everything you need for a
          wonderful dining experience.
        </span>

      </div>

      <div className="services-grid">

        {services.map((service) => (

          <div
            className="service-card"
            key={service.title}
          >

            <div className="service-icon">
              {service.icon}
            </div>

            <h2>
              {service.title}
            </h2>

            <p>
              {service.description}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}