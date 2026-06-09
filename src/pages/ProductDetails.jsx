import React from 'react'
import products from "../../data.js";
import "./productDetails.css";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams()
  const product = products.find((item) => {
    return item.id === parseInt(id)
  })
  return (
    <div className="get-details">
       <img src={product.image} alt={product.name} />
       <div className='getbtn-details'>
      <h1>Name: {product.name}</h1>
      <p>Price: ${product.price}</p>
      <p>Description: {product.description}</p>
      <button> Add to Cart </button>
      </div>
    </div>
  )
}

export default ProductDetails