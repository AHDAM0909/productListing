import React from 'react'
import "./product.css";
import products from "../../data.js";
import { Link } from 'react-router-dom';
const Product = () => {
  return (
    <>
      <div className='hero-section'>
        <div className="content">
          <h1>Fresh Minimalist</h1>
          <p>
            <span>Gear.</span>
            <span>New Arrivals.</span>
          </p>
        </div>
        <div className="hero-button">
          <button>Shop now</button>
        </div>
      </div>
      {/* product listing section */}
     <div className="product_wrapper">
        {Array.isArray(products) && products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} className="productCard">
              <img src={product.image} alt={product.name} />
              <h2>{product.name}</h2>
              <h3>Price: ₦{product.price}</h3>
              <p>Description: {product.description}</p>

              <a  href={`/product/${product.id}`}>
                <button>Show more Details</button>
              </a>
            </div>
          ))
        ) : (
          <p>No products available</p>
        )}
      </div>
    </>
  );
};

export default Product