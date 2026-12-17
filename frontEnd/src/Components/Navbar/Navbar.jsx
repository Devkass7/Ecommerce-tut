import "./Navbar.css"
import logo from '../Assets/logo.png'
import cart_icon from "../Assets/cart_icon.png"

export const Navbar = () => {
  return (
    <div className="navbar">
        <div className="nav-logo">
            <img src={logo} alt="Shop logo" />
        </div>

        <div className="cartlogo"><img src={cart_icon} alt="cart icon" /></div>
    </div>
  )
}
