import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { useState } from "react";

export const Navbar = () => {

    const[menu, setMenu] =useState("Shop")
  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Shop logo" />
        <p>ClearPath</p>
        <ul className="nav-menu">
            <li onClick={()=>{setMenu("Shop")}}>Shop {menu === "Shop"?<hr />:<></>}</li>
            <li onClick={()=>{setMenu("Men")}}>Men {menu === "Men"?<hr />:<></>} </li>
            <li onClick={()=>{setMenu("Women")}}>Women {menu === "Women"?<hr />:<></>} </li>
            <li onClick={()=>{setMenu("Kids")}}>Kids {menu === "Kids"?<hr />:<></>} </li>
        </ul></div>
        <div className="nav-login-cart">
            <button>Login</button>
            <img src={cart_icon} alt="cart icon" />
            <div className="nav-cart-count">0</div>
        </div>
      

      
    </div>
  );
};
