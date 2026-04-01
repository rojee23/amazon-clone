import React from "react";
import "./Home.css";
import Product from "./Product";
import shortid from "shortid";

const Home = () => {
  return (
    <div className="home">
      <div className="home-container">
        {/* Banner */}
        <img
          className="home-banner"
          src="https://m.media-amazon.com/images/I/71qid7QFWJL._SX3000_.jpg"
          alt="banner"
        />

        {/* Row 1 */}
        <div className="home-row">
          <Product
            id={shortid.generate()} //props
            title="The Lean Startup: How Today's Entrepreneurs Use Continuous Innovation"
            price={29.99}
            rating={5}
            image="https://m.media-amazon.com/images/I/81-QB7nDh4L._AC_UY218_.jpg"
          />

          <Product
            id={shortid.generate()}
            title="iPhone 15 Pro Max - 256GB - Titanium"
            price={1199.99}
            rating={4}
            image="https://m.media-amazon.com/images/I/81Os1SDWpcL._AC_UY218_.jpg"
          />
        </div>

        {/* Row 2 */}
        <div className="home-row">
          <Product
            id={shortid.generate()}
            title="Samsung 55-inch 4K Smart TV"
            price={499.99}
            rating={4}
            image="https://m.media-amazon.com/images/I/81q0bAGFTCL._AC_SX300_SY300_QL70_ML2_.jpg"
          />

          <Product
            id={shortid.generate()}
            title="Sony WH-1000XM5 Wireless Noise Cancelling Headphones"
            price={349.99}
            rating={5}
            image="https://m.media-amazon.com/images/I/61RAhaOOjJL._AC_SX679_.jpg"
          />

          <Product
            id={shortid.generate()}
            title="Logitech MX Master 3S Wireless Mouse"
            price={99.99}
            rating={5}
            image="https://m.media-amazon.com/images/I/61ni3t1ryQL._AC_UY218_.jpg"
          />
        </div>

        {/* Row 3 */}
        <div className="home-row">
          <Product
            id={shortid.generate()}
            title="LG UltraWide 34-inch Curved Monitor"
            price={799.99}
            rating={4}
            image="https://m.media-amazon.com/images/I/713SoTkA3FL._AC_SX300_SY300_QL70_ML2_.jpg"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;