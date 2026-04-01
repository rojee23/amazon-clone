import React from "react";
import "./Payment.css";
import { useAuth } from "../context/GlobalState";
import { Link, useNavigate } from "react-router-dom";
import { NumericFormat } from "react-number-format";
import { getBasketTotal } from "../context/AppReducer";
import { db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const Payment = () => {
  // Access global state (basket + user) and dispatch
  const { state, dispatch } = useAuth();

  // Used to navigate to the orders page after purchase
  const navigate = useNavigate();

  // Remove a single item from the basket
  const removeFromBasket = (id) => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };

  // Handle Buy Now button click
  const handleBuyNow = async () => {
    console.log("handleBuyNow started");

    // User must be logged in to place an order
    if (!state.user) {
      alert("You must be logged in");
      return;
    }

    console.log("User:", state.user.uid);

    // Create a unique order ID using timestamp
    const orderId = Date.now().toString();

    try {
      // Save order inside Firestore under:
      // users → userId → orders → orderId
      await setDoc(doc(db, "users", state.user.uid, "orders", orderId), {
        basket: state.basket, // All items in the basket
        amount: getBasketTotal(state.basket), // Total price
        created: serverTimestamp(), // Firestore timestamp
      });

      console.log("Order saved!");

      // Empty the basket after successful order
      dispatch({ type: "EMPTY_BASKET" });
      console.log("Basket emptied");

      // Redirect to orders page
      navigate("/orders");
      console.log("Navigated to /orders");
    } catch (error) {
      console.error("Error saving order:", error);
    }
  };

  return (
    <div className="payment">
      {/* Header showing number of items */}
      <h1>
        Checkout (<Link to="/checkout">{state.basket.length} items</Link>)
      </h1>

      {/* ============================
          DELIVERY SECTION
      ============================ */}
      <div className="payment-section">
        <h3>Delivery Address</h3>
        <div className="payment-details">
          <p>{state.user?.email}</p>
          <p>Damascus, Syria</p>
        </div>
      </div>

      <div className="payment-section">
        <h3>Review Items</h3>
        <div className="payment-items">
          {state.basket.map((item, index) => (
            <div key={index} className="payment-product">
              <img src={item.image} alt={item.title} />

              <div className="payment-product-info">
                <p className="title">{item.title}</p>
                <p className="price">${item.price}</p>
                <p className="rating">{"⭐".repeat(item.rating)}</p>

                <button
                  className="remove-btn"
                  onClick={() => removeFromBasket(item.id)}
                >
                  Remove from Basket
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="payment-section">
        <h3>Payment Method</h3>

        <div className="payment-details">
          {/* Display total price */}
          <NumericFormat
            value={getBasketTotal(state.basket)}
            displayType="text"
            thousandSeparator={true}
            decimalScale={2}
            prefix="$"
            renderText={(value) => <h3>Order Total: {value}</h3>}
          />

          {/* Buy Now button */}
          <button className="buy-now-btn" onClick={handleBuyNow}>
            <span>Buy Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
