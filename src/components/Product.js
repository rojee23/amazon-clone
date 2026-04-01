import React from "react";
import "./Product.css";
import { useAuth } from "../context/GlobalState";

const Product = ({ id, title, price, image, rating }) => {
  // Access dispatch from Context API to update global state (basket)
  const { dispatch } = useAuth();

  // Function to handle adding product to basket + animation
  const addToBasket = () => {
    // ============================
    // FLY TO CART ANIMATION
    const productImage = document.querySelector(`#img-${id}`);
    const cartIcon = document.querySelector(".header-Basket-option img");

    if (productImage && cartIcon) {
      const imgClone = productImage.cloneNode(true);
      const rect = productImage.getBoundingClientRect();

      imgClone.style.position = "fixed";
      imgClone.style.top = rect.top + "px";
      imgClone.style.left = rect.left + "px";
      imgClone.style.width = productImage.offsetWidth + "px";
      imgClone.style.height = productImage.offsetHeight + "px";
      imgClone.style.transition = "all 0.7s ease";
      imgClone.style.zIndex = 9999;

      document.body.appendChild(imgClone);
      const cartRect = cartIcon.getBoundingClientRect();

      // Move clone toward the cart
      setTimeout(() => {
        imgClone.style.top = cartRect.top + "px";
        imgClone.style.left = cartRect.left + "px";
        imgClone.style.width = "20px";
        imgClone.style.height = "20px";
        imgClone.style.opacity = "0.3";
      }, 50);

      // Remove clone after animation ends
      setTimeout(() => {
        imgClone.remove();
      }, 800);
    }

    // ADD PRODUCT TO BASKET
    dispatch({
      type: "ADD_TO_BASKET",
      item: { id, title, price, image, rating },
    });
  };

  return (
    <div className="product">
      {/* Product information */}
      <div className="product-info">
        <p>{title}</p>

        <p className="product-price">
          <strong>${price}</strong>
        </p>

        <div className="product-rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <span key={i}>⭐</span>
            ))}
        </div>
      </div>

      {/* Product image with unique ID for animation */}
      <img id={`img-${id}`} src={image} alt={title} />
      <button onClick={addToBasket}>Add to Basket</button>
    </div>
  );
};

export default Product;
