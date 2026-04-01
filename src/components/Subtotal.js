import React from "react";
import "./Subtotal.css";
import { useAuth } from "../context/GlobalState";
import { NumericFormat } from "react-number-format";
import { getBasketTotal } from "../context/AppReducer";
import { useNavigate } from "react-router-dom";

const Subtotal = () => {
  const { state } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="subtotal">
      <NumericFormat
        value={getBasketTotal(state.basket)}
        displayType="text"
        thousandSeparator={true}
        decimalScale={2}
        prefix="$"
        renderText={(value) => (
          <>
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
