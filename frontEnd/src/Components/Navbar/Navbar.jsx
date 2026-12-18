import "./Navbar.css";
import logo from "../Assets/logo.png";
import cart_icon from "../Assets/cart_icon.png";

export const Navbar = () => {
  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="Shop logo" />
        <p>ClearPath</p>
        <ul className="nav-menu">
            <li>Shop <hr /></li>
            <li>Men</li>
            <li>Women</li>
            <li>Kids</li>
        </ul></div>
        <div className="nav-login-cart">
            <button>Login</button>
            <img src={cart_icon} alt="cart icon" />
            <div className="nav-cart-count">0</div>
        </div>
      

      
    </div>
  );
};
