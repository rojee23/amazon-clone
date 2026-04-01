import React from "react";
import "./Subtotal.css";
import { useAuth } from "../context/GlobalState";
import { NumericFormat } from "react-number-format";
import { getBasketTotal } from "../context/AppReducer";
import { useNavigate } from "react-router-dom";

const Subtotal = () => {
  // Access global state (basket)
  const { state } = useAuth();

  // Used to navigate to the payment page
  const navigate = useNavigate();

  return (
    <div className="subtotal">
      {/* Format and display the total price using react-number-format */}
      <NumericFormat
        value={getBasketTotal(state.basket)} // Calculate total basket price
        displayType="text"
        thousandSeparator={true} // Add commas (1,234.56)
        decimalScale={2} // Always show 2 decimal places
        prefix="$" // Add dollar sign
        renderText={(value) => (
          <>
            {/* Show subtotal and number of items */}
            <p>
              Subtotal ({state.basket.length} items): <strong>{value}</strong>
            </p>

            <small className="subtotal-gift">
              <input type="checkbox" /> This order contains a gift
            </small>
          </>
        )}
      />

      <button onClick={() => navigate("/payment")}>Proceed to Checkout</button>
    </div>
  );
};

export default Subtotal;
