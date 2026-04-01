import React from "react";
import { Link } from "react-router-dom";
import amazonlogo from "../images/amazonlogo.png";
import searchicon from "../images/icons/searchicon.png";
import shoppingcart from "../images/icons/shoppingcart.png";
import { auth } from "../firebase";
import { useAuth } from "../context/GlobalState";
import "./Header.css";

const Header = () => {
  // Access global state (user + basket) from Context API
  const { state } = useAuth();
  const user = state.user;

  // Handle sign-out when user is logged in
  const handleAuthentication = () => {
    if (user) {
      auth.signOut(); // Firebase sign-out
    }
  };

  return (
    <div className="header">
      <Link to="/">
        <img className="header-logo" src={amazonlogo} alt="amazonlogo" />
      </Link>

        <div className="header-search">
        <input
          className="header-search-input"
          type="text"
          placeholder="Search Amazon.sy"
        />
        <img className="header-search-icon" src={searchicon} alt="searchicon" />
      </div>

      <div className="header-nav">
        {/* Sign In / Sign Out section */}
        <Link to={!user && "/Login"}>
          <div className="header-option" onClick={handleAuthentication}>
            <div className="header-optionLineOne">
              {/* Show user email if logged in, otherwise Guest */}
              Hello {user ? user.email : "Guest"}
            </div>
            <div className="header-optionLineTwo">
              {/* Toggle between Sign In and Sign Out */}
              {user ? "Sign Out" : "Sign In"}
            </div>
          </div>
        </Link>

         <Link to="/orders">
          <div className="header-option">
            <div className="header-optionLineOne">Returns</div>
            <div className="header-optionLineTwo">& Orders</div>
          </div>
        </Link>

        <div className="header-option">
          <div className="header-optionLineOne">Your</div>
          <div className="header-optionLineTwo">Prime</div>
        </div>

        <Link to="/checkout">
          <div className="header-Basket-option">
            <img src={shoppingcart} alt="shoppingcart" />
            {/* Show number of items in basket */}
            <span className="header-Basket-count">{state.basket?.length}</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
