import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import "./navbar.css";
const Navbar = () => {
  return (
    <header>
      <div className='logo'>
        <h1>Shop<span>ify</span></h1>
      </div>
      <nav>
        <ul className="nav_links">
          <li>
            <a href="">Home</a>
          </li>
           <li>
            <a href="">Products</a>
          </li>
           <li>
            <a href="">About</a>
          </li>
        </ul>
      </nav>
      <div className="cart-section">
        <div className="cart-icon">
          <FaShoppingCart  className='icon'/>
        </div>
        <div className="profile-icon">
          <FaUsers className='icon' />
        </div>
      </div>
    </header>
  )
}

export default Navbar