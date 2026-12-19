import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";
import { useState } from "react";
import { Link } from "react-router";

export const Navbar = () => {

    const[menu, setMenu] =useState("Shop")
  return (
    <div className="navbar">
      <div className="nav-logo">
        <Link className="link" to="/"><img src={logo} alt="Shop logo" /> 
        
        </Link>
        <p><Link className="link" to="/">ClearPat</Link>h</p>
        
       
        <ul className="nav-menu">
         <li onClick={()=>{setMenu("Shop")}}> <Link className="link" to="/">Shop  </Link>{menu === "Shop"?<hr />:<></>}</li>
        <li onClick={()=>{setMenu("Men")}}>  <Link className="link" to="men">Men</Link> {menu === "Men"?<hr />:<></>} </li>
         <li onClick={()=>{setMenu("Women")}}> <Link className="link" to="women">Women </Link>{menu === "Women"?<hr />:<></>} </li>
         <li onClick={()=>{setMenu("Kids")}}> <Link className="link" to="kids">Kids</Link> {menu === "Kids"?<hr />:<></>} </li>
            
            
            
            
        </ul></div>
        <div className="nav-login-cart">
            
            <button><Link className="link"  to="login  ">Login</Link></button>
            <Link className="link"  to="cart"> <img src={cart_icon} alt="cart icon" /></Link>
            <div className="nav-cart-count"><Link  className="link" to="cart">0</Link></div>
           
            
        </div>
      

      
    </div>
  );
};
