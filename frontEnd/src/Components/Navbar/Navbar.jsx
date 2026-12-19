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
        <Link className="link" to="/"><p>ClearPath</p></Link>
        
       
        <ul className="nav-menu">
          <Link className="link" to="/"><li onClick={()=>{setMenu("Shop")}}>Shop {menu === "Shop"?<hr />:<></>}</li> </Link>
          <Link className="link" to="men"><li onClick={()=>{setMenu("Men")}}>Men {menu === "Men"?<hr />:<></>} </li></Link>
          <Link className="link" to="women"><li onClick={()=>{setMenu("Women")}}>Women {menu === "Women"?<hr />:<></>} </li></Link>
          <Link className="link" to="kids"><li onClick={()=>{setMenu("Kids")}}>Kids {menu === "Kids"?<hr />:<></>} </li></Link>
            
            
            
            
        </ul></div>
        <div className="nav-login-cart">
            
            <Link className="link"  to="login  "><button>Login</button></Link>
            <Link className="link"  to="cart"> <img src={cart_icon} alt="cart icon" /></Link>
            <Link  className="link" to="cart"><div className="nav-cart-count">0</div></Link>
           
            
        </div>
      

      
    </div>
  );
};
