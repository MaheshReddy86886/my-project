import React from "react";

import "../css/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div>
          <h2>🍽️ FoodVilla</h2>

          <p>
            Delicious food, memorable moments and
            exceptional dining experiences.
          </p>
        </div>

        <div>
          <h3>Opening Hours</h3>

          <p>Monday - Friday: 11 AM - 11 PM</p>

          <p>Saturday - Sunday: 10 AM - 12 AM</p>
        </div>

        <div>
          <h3>Contact</h3>

          <p>📍 Hyderabad, India</p>

          <p>📞 +91 98765 43210</p>

          <p>✉️ hello@foodvilla.com</p>
        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 FoodVilla. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}