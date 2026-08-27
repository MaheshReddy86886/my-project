import React, {
  useReducer,
  useState,
} from "react";

import {
  initialState,
  reservationReducer,
} from "../reducer/reservationReducer";

import "../css/Reservation.css";

export default function Reservation() {

  const [form, dispatch] =
    useReducer(
      reservationReducer,
      initialState
    );

  const [submitted, setSubmitted] =
    useState(false);

  const [errors, setErrors] =
    useState({});

  const handleChange = (event) => {

    dispatch({
      type: "UPDATE_FIELD",

      field: event.target.name,

      value: event.target.value,
    });

  };

  const validate = () => {

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name =
        "Name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email =
        "Email is required.";
    } else if (
      !/\S+@\S+\.\S+/.test(form.email)
    ) {
      newErrors.email =
        "Enter a valid email.";
    }

    if (!form.phone.trim()) {
      newErrors.phone =
        "Phone number is required.";
    }

    if (!form.date) {
      newErrors.date =
        "Select a date.";
    }

    if (!form.time) {
      newErrors.time =
        "Select a time.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {

    event.preventDefault();

    const validationErrors =
      validate();

    setErrors(validationErrors);

    if (
      Object.keys(validationErrors)
        .length > 0
    ) {
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {

    dispatch({
      type: "RESET",
    });

    setErrors({});

    setSubmitted(false);
  };

  return (
    <section className="reservation-page">

      <div className="reservation-card">

        {!submitted ? (

          <>
            <div className="reservation-heading">

              <p>
                RESERVE YOUR TABLE
              </p>

              <h1>
                Make a Reservation
              </h1>

              <span>
                Plan your perfect dining
                experience with us.
              </span>

            </div>

            <form
              className="reservation-form"
              onSubmit={handleSubmit}
            >

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />

                  {errors.name && (
                    <small>
                      {errors.name}
                    </small>
                  )}

                </div>

                <div className="form-group">

                  <label>
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />

                  {errors.email && (
                    <small>
                      {errors.email}
                    </small>
                  )}

                </div>

              </div>

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Phone
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />

                  {errors.phone && (
                    <small>
                      {errors.phone}
                    </small>
                  )}

                </div>

                <div className="form-group">

                  <label>
                    Guests
                  </label>

                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                  >
                    <option value="1">
                      1 Guest
                    </option>

                    <option value="2">
                      2 Guests
                    </option>

                    <option value="3">
                      3 Guests
                    </option>

                    <option value="4">
                      4 Guests
                    </option>

                    <option value="5">
                      5 Guests
                    </option>

                    <option value="6">
                      6 Guests
                    </option>

                  </select>

                </div>

              </div>

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                  />

                  {errors.date && (
                    <small>
                      {errors.date}
                    </small>
                  )}

                </div>

                <div className="form-group">

                  <label>
                    Time
                  </label>

                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                  />

                  {errors.time && (
                    <small>
                      {errors.time}
                    </small>
                  )}

                </div>

              </div>

              <div className="form-group">

                <label>
                  Special Request
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Any special requests?"
                  rows="4"
                />

              </div>

              <button
                type="submit"
                className="reservation-button"
              >
                Reserve Table
              </button>

            </form>
          </>

        ) : (

          <div className="success-box">

            <div className="success-icon">
              ✓
            </div>

            <h1>
              Reservation Confirmed!
            </h1>

            <p>
              Thank you, {form.name}.
            </p>

            <p>
              Your table for{" "}
              <strong>
                {form.guests} guests
              </strong>{" "}
              has been reserved.
            </p>

            <p>
              {form.date} at {form.time}
            </p>

            <button
              onClick={resetForm}
            >
              Make Another Reservation
            </button>

          </div>

        )}

      </div>

    </section>
  );
}