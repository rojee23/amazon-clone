import React from "react";
import "./Checkout.css";
import { useAuth } from "../context/GlobalState";
import Subtotal from "./Subtotal";

const Checkout = () => {
  const { state, dispatch } = useAuth();

  return (
    <div className="checkout">
      <div className="checkout-left">
        <h3>Hello, {state.user?.email}</h3>
        <h2 className="checkout-title">Your Shopping Basket</h2>

        {state.basket.length === 0 && (
          <p className="empty-msg">Your basket is empty.</p>
        )}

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
                    type: "REMOVE_FROM_BASKET",
                    id: item.id,
                  })
                }
              >
                Remove from Basket
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="checkout-right">
        <Subtotal />
      </div>
    </div>
  );
};

export default Checkout;