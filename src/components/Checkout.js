import React from "react";
import "./Checkout.css";
import { useAuth } from "../context/GlobalState";
import Subtotal from "./Subtotal";

const Checkout = () => {
  // Access global state (basket + user) and dispatch function
  const { state, dispatch } = useAuth();

  return (
    <div className="checkout">
      {/* LEFT SIDE: Basket items */}
      <div className="checkout-left">
        <h3>Hello, {state.user?.email}</h3>
        <h2 className="checkout-title">Your Shopping Basket</h2>

        {/* If basket is empty, show message */}
        {state.basket.length === 0 && (
          <p className="empty-msg">Your basket is empty.</p>
        )}

        {/* Loop through basket items and display each product */}
        {state.basket.map((item, index) => (
          <div className="checkout-product" key={index}>
            <img src={item.image} alt={item.title} />
            <div className="checkout-product-info">
              <p className="title">{item.title}</p>
              <p className="price">${item.price}</p>
              <p className="rating">{"⭐".repeat(item.rating)}</p>
              <button
                className="remove-btn"
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_BASKET", // Action type for reducer
                    id: item.id, // Remove item by ID
                  })
                }
              >
                Remove from Basket
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE: Subtotal section */}
      <div className="checkout-right">
        <Subtotal />
      </div>
    </div>
  );
};

export default Checkout;
