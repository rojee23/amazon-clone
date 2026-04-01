import React from "react";
import "./Payment.css";
import { useAuth } from "../context/GlobalState";
import { Link, useNavigate } from "react-router-dom";
import { NumericFormat } from "react-number-format";
import { getBasketTotal } from "../context/AppReducer";
import { db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const Payment = () => {
  const { state, dispatch } = useAuth();
  const navigate = useNavigate();

  const removeFromBasket = (id) => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };

  const handleBuyNow = async () => {
    console.log("handleBuyNow started");

    if (!state.user) {
      alert("You must be logged in");
      return;
    }

    console.log("User:", state.user.uid);

    const orderId = Date.now().toString();

    try {
      await setDoc(doc(db, "users", state.user.uid, "orders", orderId), {
        basket: state.basket,
        amount: getBasketTotal(state.basket),
        created: serverTimestamp(),
      });

      console.log("Order saved!");

      dispatch({ type: "EMPTY_BASKET" });
      console.log("Basket emptied");

      navigate("/orders");
      console.log("Navigated to /orders");
    } catch (error) {
      console.error("Error saving order:", error);
    }
  };

  return (
    <div className="payment">
      <h1>
        Checkout (<Link to="/checkout">{state.basket.length} items</Link>)
      </h1>

      {/* Delivery */}
      <div className="payment-section">
        <h3>Delivery Address</h3>
        <div className="payment-details">
          <p>{state.user?.email}</p>
          <p>Damascus, Syria</p>
        </div>
      </div>

      {/* Review Items */}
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

      {/* Payment Method */}
      <div className="payment-section">
        <h3>Payment Method</h3>

        <div className="payment-details">
          <NumericFormat
            value={getBasketTotal(state.basket)}
            displayType="text"
            thousandSeparator={true}
            decimalScale={2}
            prefix="$"
            renderText={(value) => <h3>Order Total: {value}</h3>}
          />

          <button className="buy-now-btn" onClick={handleBuyNow}>
            <span>Buy Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
